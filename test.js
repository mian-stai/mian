'use strict';
const assert = require('assert');
const { completionRate } = require('./progress');
assert.strictEqual(completionRate(3, 4), 0.75);
assert.throws(() => completionRate(5, 4), /done 非法/);
assert.throws(() => completionRate(1, 0), /total 必须为正整数/);
console.log('[OK] 3/3 用例通过 · DoD 满足');
