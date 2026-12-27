'use strict';
const assert = require('assert');
const { addRecord, totalMinutes } = require('./src/records');
// 验收：非法 minutes 必须被拒绝，合法记录正常汇总
let r = [];
r = addRecord(r, '2026-12-27', 30);
r = addRecord(r, '2026-12-28', 45);
assert.strictEqual(totalMinutes(r), 75);
assert.throws(() => addRecord(r, '2026-12-29', -5), /正数/);
console.log('[OK] 交接修复验证通过');
