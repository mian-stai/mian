'use strict';
// W10 虚假修复与回归狙击：用回归测试套件戳破 AI「Bug 已完美修复」的假象
const { runRegression } = require('./tests/regression');
const original = require('./src/calculator');
const fake = require('./fixed/ai-fake-fix');
const human = require('./fixed/human-fix');

console.log('=== 基线：存在边界 Bug ===');
const f0 = runRegression(original, 'baseline');

console.log('\n=== AI 虚假修复：新用例通过，但破坏公共数据结构 ===');
console.log('  average([]) =', fake.average([]), '（新用例看似通过）');
const f1 = runRegression(fake, 'ai-fake-fix');

console.log('\n=== 人类正确修复：针对性修复 + 全量回归变绿 ===');
const f2 = runRegression(human, 'human-fix');

if (f0 !== 1 || f1 < 1 || f2 !== 0) {
  console.error('[FAIL] 预期：基线 1 失败、AI 虚假修复触发回归报警、人类修复全绿');
  process.exit(1);
}
console.log('\n[PASS] 虚假修复与回归狙击：回归测试套件是守住质量底线的确定性手段');
