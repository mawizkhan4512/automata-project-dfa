const assert = require('assert');
const { buildDFA, runDFA } = require('./src/dfa.js');
const d = buildDFA({ states: 'E,O', alpha: '0,1', start: 'E', accept: 'E', trans: 'E,0,O\nE,1,E\nO,0,E\nO,1,O' });
assert.strictEqual(runDFA(d, '1001').at(-1), 'E');
assert.strictEqual(runDFA(d, '10').at(-1), 'O');
console.log('Tests passed');
