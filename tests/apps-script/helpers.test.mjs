import test from 'node:test';
import assert from 'node:assert';
import path from 'node:path';
import { loadGas } from './load-gas.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const gas = loadGas({
  files: [
    path.join(root, 'apps-script/I18n.gs'),
    path.join(root, 'apps-script/Offer.gs'),
  ],
  globals: {
    PropertiesService: {
      getScriptProperties: () => ({ getProperty: () => null }),
      getUserProperties: () => ({ getProperty: () => null }),
    },
    Session: { getActiveUserLocale: () => 'en' },
    Utilities: { getUuid: () => 'uuid', sleep: () => {} },
    Logger: { log: () => {} },
    Drive: {},
  },
});

test('containsId_ finds nested node and is defensive', () => {
  const tree = { id: 'a', children: [{ id: 'b', children: [] }, { id: 'c' }] };
  assert.equal(gas.containsId_(tree, 'a'), true);
  assert.equal(gas.containsId_(tree, 'b'), true);
  assert.equal(gas.containsId_(tree, 'c'), true);
  assert.equal(gas.containsId_(tree, 'z'), false);
  assert.equal(gas.containsId_({ id: 'x' }, 'x'), true);
});

test('dedupeRoots_ drops roots nested under another root', () => {
  const roots = [
    { id: 'r1', children: [{ id: 'child', children: [] }] },
    { id: 'child', children: [] },
    { id: 'r2', children: [] },
  ];
  const out = gas.dedupeRoots_(roots);
  assert.deepEqual(out.map((n) => n.id), ['r1', 'r2']);
});

test('dedupeItems_ keeps first occurrence by id', () => {
  const out = gas.dedupeItems_([{ id: '1', n: 'a' }, { id: '2', n: 'b' }, { id: '1', n: 'c' }]);
  assert.deepEqual(out, [{ id: '1', n: 'a' }, { id: '2', n: 'b' }]);
});

test('fmtBytes_ formats bytes in English locale', () => {
  assert.equal(gas.fmtBytes_(0), '0 B');
  assert.equal(gas.fmtBytes_(12), '12 B');
  assert.equal(gas.fmtBytes_(1536), '1.5 KB');
});

test('assembleTreeFrom_ counts transfers once when a folder is reachable via multiple roots', () => {
  const state = {
    items: [
      { id: 'rootA' },
      { id: 'rootB' },
      { id: 'deep' },
      { id: 'file1', mimeType: 'application/pdf' },
    ],
    folders: {
      rootA: { n: 'Root A', s: ['deep'], f: [] },
      rootB: { n: 'Root B', s: ['deep'], f: [] },
      deep: { n: 'Deep', s: [], f: ['file1'] },
    },
    roots: ['rootA', 'rootB'],
  };
  const out = gas.assembleTreeFrom_(state);
  assert.equal(out.count, 4);
  assert.equal(out.trees.length, 2);
  assert.equal(out.trees[0].transfers, 3);
  assert.equal(out.trees[1].transfers, 1);
});

test('assembleTreeFrom_ does not double-count a root that is also a child', () => {
  const state = {
    items: [
      { id: 'rootA' },
      { id: 'childFolder' },
      { id: 'file1', mimeType: 'application/pdf' },
    ],
    folders: {
      rootA: { n: 'Root A', s: ['childFolder'], f: [] },
      childFolder: { n: 'Child Folder', s: [], f: ['file1'] },
    },
    roots: ['rootA', 'childFolder'],
  };
  const out = gas.assembleTreeFrom_(state);
  assert.equal(out.count, 3);
  assert.equal(out.trees.length, 1);
  assert.equal(out.trees[0].transfers, 3);
});
