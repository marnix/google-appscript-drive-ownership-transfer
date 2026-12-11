import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { loadGas } from './load-gas.mjs';

const root = path.resolve(import.meta.dirname, '../..');

function makeProps(seed = {}) {
  const data = new Map(Object.entries(seed));
  return {
    getProperty: (k) => (data.has(k) ? data.get(k) : null),
    setProperty: (k, v) => { data.set(k, String(v)); },
    deleteProperty: (k) => { data.delete(k); },
    getProperties: () => Object.fromEntries(data.entries()),
    _data: data,
  };
}

function makeGas({ scriptProps = makeProps(), userProps = makeProps(), now = 100000 } = {}) {
  let clock = now;
  const gas = loadGas({
    files: [path.join(root, 'apps-script/I18n.gs'), path.join(root, 'apps-script/Offer.gs')],
    globals: {
      PropertiesService: {
        getScriptProperties: () => scriptProps,
        getUserProperties: () => userProps,
      },
      Session: {
        getActiveUserLocale: () => 'en',
        getActiveUser: () => ({ getEmail: () => 'user@example.com' }),
      },
      Utilities: { getUuid: () => 'uuid-1', sleep: () => {} },
      Logger: { log: () => {} },
      Drive: { Files: { list: () => ({ files: [], nextPageToken: null }), get: () => ({}) }, About: { get: () => ({}) }, Permissions: { list: () => ({ permissions: [] }) } },
      Date: class extends Date { static now() { return clock; } constructor(...a){ if(a.length===0) super(clock); else super(...a);} },
    },
  });
  return { gas, scriptProps, userProps, setNow: (v) => { clock = v; } };
}

test('job state uses user properties; ORG_EMAIL stays in script properties', () => {
  const scriptProps = makeProps({ ORG_EMAIL: 'org@example.com' });
  const userProps = makeProps();
  const { gas } = makeGas({ scriptProps, userProps });
  gas.saveState_('tok', { phase: 'scan' });
  assert.equal(scriptProps.getProperty('job_tok_n'), null);
  assert.equal(userProps.getProperty('job_tok_n'), '1');
  assert.equal(gas.getTargetEmail_(), 'org@example.com');
});

test('claimActiveJob_ stores active pointer in user properties', () => {
  const userProps = makeProps();
  const { gas } = makeGas({ userProps });
  const token = gas.claimActiveJob_('offer', 'scan', false);
  assert.equal(token, 'uuid-1');
  const active = JSON.parse(userProps.getProperty('job_active'));
  assert.equal(active.token, 'uuid-1');
  assert.equal(active.mode, 'offer');
  assert.equal(active.phase, 'scan');
  assert.equal(active.progressing, true);
});

test('fresh progressing job blocks new claim unless forced', () => {
  const userProps = makeProps();
  const { gas } = makeGas({ userProps, now: 1000 });
  gas.claimActiveJob_('offer', 'scan', false);
  assert.throws(() => gas.claimActiveJob_('offer', 'scan', false), /already appears to be in progress|jobActive/);
});

test('stale job can be replaced', () => {
  const userProps = makeProps();
  const { gas, setNow } = makeGas({ userProps, now: 1000 });
  gas.claimActiveJob_('offer', 'scan', false);
  setNow(1000 + 10 * 60 * 1000);
  const token2 = gas.claimActiveJob_('offer', 'scan', false);
  assert.equal(token2, 'uuid-1');
});

test('mismatched token cannot save/continue', () => {
  const userProps = makeProps();
  const { gas } = makeGas({ userProps, now: 1000 });
  gas.claimActiveJob_('offer', 'scan', false);
  userProps.setProperty('job_other_n', '1');
  userProps.setProperty('job_other_0', JSON.stringify({ phase: 'scan', queue: [] }));
  assert.throws(() => gas.saveState_('other', { phase: 'scan' }), /replaced|superseded/);
  assert.throws(() => gas.assertActiveToken_('other'), /replaced|superseded/);
});

test('resetActiveJob clears token state and active pointer', () => {
  const userProps = makeProps();
  const { gas } = makeGas({ userProps, now: 1000 });
  const token = gas.claimActiveJob_('offer', 'scan', false);
  gas.saveState_(token, { phase: 'scan', queue: ['x'] });
  const res = gas.resetActiveJob(true);
  assert.equal(res.cleared, true);
  assert.equal(userProps.getProperty('job_active'), null);
  assert.equal(userProps.getProperty('job_uuid-1_n'), null);
});

test('getJobStatus reports stale vs fresh', () => {
  const userProps = makeProps();
  const { gas, setNow } = makeGas({ userProps, now: 1000 });
  gas.claimActiveJob_('offer', 'scan', false);
  assert.equal(gas.getJobStatus().blocking, true);
  setNow(1000 + 10 * 60 * 1000);
  const s = gas.getJobStatus();
  assert.equal(s.hasActive, true);
  assert.equal(s.fresh, false);
  assert.equal(s.blocking, false);
});

test('resetActiveJob blocked for fresh active without force', () => {
  const userProps = makeProps();
  const { gas } = makeGas({ userProps, now: 1000 });
  gas.claimActiveJob_('offer', 'scan', false);
  const r = gas.resetActiveJob(false);
  assert.equal(r.cleared, false);
  assert.equal(r.blocked, true);
  assert.equal(gas.getJobStatus().hasActive, true);
});
