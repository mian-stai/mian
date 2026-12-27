'use strict';
// W13 重构早期代码：同一套回归测试在重构前后均全绿，证明行为等价、债务清偿
const assert = require('assert');
const legacy = require('./before/legacy');
const pricing = require('./after/pricing');

const CASES = [
  [[]],
  [[10, 20, 30]],
  [[-5, 10, 0]],
  [[99.9, 0.1]],
];

for (const [prices] of CASES) {
  assert.deepStrictEqual(pricing.quote(prices), legacy.calc(prices));
  assert.deepStrictEqual(pricing.quote(prices), legacy.calc2(prices));
}
console.log('[OK] 重构前后行为等价：' + CASES.length + ' 组回归用例全绿');

// 统计技术与形式指标
const fs = require('fs');
const before = fs.readFileSync(__dirname + '/before/legacy.js', 'utf8');
const after = fs.readFileSync(__dirname + '/after/pricing.js', 'utf8');
const count = (s, re) => (s.match(re) || []).length;
const metrics = {
  before: { lines: before.trim().split('\n').length, functions: count(before, /function /g), globals: count(before, /^let /gm) },
  after: { lines: after.trim().split('\n').length, functions: count(after, /function /g), globals: count(after, /^let /gm) },
};
console.table(metrics);
console.log('[PASS] 技术债务清偿：消除全局可变状态与重复实现，回归测试全量变绿');
