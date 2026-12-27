'use strict';
// W14 期末验收脚本：默认检验考生实现 scaffold/index.js；--reference 检验教师参考答案
const assert = require('assert');
const { spawnSync } = require('child_process');
const path = require('path');

const entry = process.argv.includes('--reference')
  ? path.join(__dirname, 'reference', 'solution.js')
  : path.join(__dirname, 'scaffold', 'index.js');
const { createApp } = require(entry);

// 进程内验证核心功能（数据仅存内存，符合三不原则）
const app = createApp();
assert.deepStrictEqual(app.summary(), {});
app.add('编码', 30);
app.add('编码', 15);
app.add('评审', 10);
assert.deepStrictEqual(app.summary(), { 编码: 45, 评审: 10 });
assert.throws(() => app.add('编码', -3), /正整数|非法|须为/);

// CLI 入口验证：空汇总、非法输入退出码
function cli(args) {
  return spawnSync(process.execPath, [entry, ...args], { encoding: 'utf8' });
}
const r0 = cli(['summary']);
assert.strictEqual(r0.status, 0);
assert.strictEqual(r0.stdout.trim(), '{}');
const r5 = cli(['add', '编码', '-3']);
assert.notStrictEqual(r5.status, 0, '非法分钟数须报错退出');

console.log('[OK] 期末综合实操验收：CLI 入口、汇总、边界与非法输入全部通过');
