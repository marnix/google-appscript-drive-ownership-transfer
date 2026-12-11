import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

export function loadGas({ files, globals = {} }) {
  const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    Intl,
    Math,
    Date,
    Number,
    String,
    Boolean,
    Object,
    Array,
    JSON,
    RegExp,
    Error,
    isNaN,
    isFinite,
    parseInt,
    parseFloat,
    ...globals,
  };
  sandbox.global = sandbox;
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  for (const file of files) {
    const code = fs.readFileSync(file, 'utf8');
    vm.runInContext(code, sandbox, { filename: path.basename(file) });
  }
  return sandbox;
}
