'use strict';
// 回归测试套件：覆盖正常输入、空值、非法边界等 >=5 个核心用例
const assert = require('assert');
function runRegression(calc, label) {
  const cases = [
    ['sum 正常', () => assert.strictEqual(calc.sum([1, 2, 3]), 6)],
    ['sum 空数组', () => assert.strictEqual(calc.sum([]), 0)],
    ['average 正常', () => assert.strictEqual(calc.average([2, 4, 6]), 4)],
    ['average 单元素', () => assert.strictEqual(calc.average([7]), 7)],
    ['average 空数组边界', () => assert.strictEqual(calc.average([]), 0)],
    ['average 负数', () => assert.strictEqual(calc.average([-2, 2]), 0)],
    ['sum 不篡改入参顺序', () => { const a = [3, 1, 2]; calc.sum(a); assert.deepStrictEqual(a, [3, 1, 2]); }],
  ];
  let pass = 0, fail = 0;
  for (const [name, fn] of cases) {
    try { fn(); pass++; }
    catch (e) { fail++; console.log(`  [FAIL] ${label} · ${name}: ${e.message}`); }
  }
  console.log(`[${label}] 回归结果: ${pass} 通过 / ${fail} 失败`);
  return fail;
}
module.exports = { runRegression };
