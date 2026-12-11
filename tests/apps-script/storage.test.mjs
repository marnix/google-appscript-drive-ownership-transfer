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

function makeGas({ scriptProps = makeProps(), userProps = makeProps() } = {}) {
  return loadGas({
    files: [
      path.join(root, 'apps-script/I18n.gs'),
      path.join(root, 'apps-script/Offer.gs'),
    ],
    globals: {
      PropertiesService: {
        getScriptProperties: () => scriptProps,
        getUserProperties: () => userProps,
      },
      Session: { getActiveUserLocale: () => 'en', getActiveUser: () => ({ getEmail: () => '' }) },
      Utilities: { getUuid: () => 'uuid', sleep: () => {} },
      Logger: { log: () => {} },
      Drive: {},
    },
  });
}

test('saveState_ / getState_ roundtrip and chunking', () => {
  const props = makeProps();
  const gas = makeGas({ scriptProps: props, userProps: props });
  const state = { phase: 'scan', items: Array.from({ length: 300 }, (_, i) => ({ id: 'id' + i, name: 'name ' + i })) };
  gas.saveState_('tok', state);
  const n = Number(props.getProperty('job_tok_n'));
  assert.ok(n >= 2);
  assert.deepEqual(gas.getState_('tok'), state);
});

test('deleteState_ removes chunked keys', () => {
  const props = makeProps();
  const gas = makeGas({ scriptProps: props, userProps: props });
  gas.saveState_('tok', { a: 'x'.repeat(20000) });
  assert.ok(props.getProperty('job_tok_n'));
  gas.deleteState_('tok');
  const keys = [...props._data.keys()].filter((k) => k.startsWith('job_tok_'));
  assert.deepEqual(keys, []);
  assert.equal(gas.getState_('tok'), null);
});

test('saveState_ rejects oversized state', () => {
  const props = makeProps();
  const gas = makeGas({ scriptProps: props, userProps: props });
  assert.throws(() => gas.saveState_('tok', { big: 'x'.repeat(500000) }), /Too many files and folders|Te veel/);
});

test('cleanupStaleJobs removes only job_ keys', () => {
  const props = makeProps({ ORG_EMAIL: 'org@example.com', job_a_n: '1', job_a_0: '{}', other: 'keep' });
  const gas = makeGas({ scriptProps: props, userProps: props });
  const removed = gas.cleanupStaleJobs();
  assert.equal(removed, 2);
  assert.equal(props.getProperty('ORG_EMAIL'), 'org@example.com');
  assert.equal(props.getProperty('other'), 'keep');
  assert.equal(props.getProperty('job_a_n'), null);
});
