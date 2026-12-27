'use strict';
// 一键验证：证明 broken 在干净环境崩溃、fixed 自包含通过。
const { spawnSync } = require('child_process');
const path = require('path');

function run(file) {
  return spawnSync(process.execPath, [file], { encoding: 'utf8' });
}

const broken = path.join(__dirname, 'broken', 'stats.js');
const fixed = path.join(__dirname, 'fixed', 'stats.js');

const r1 = run(broken);
const crashed = r1.status !== 0 && /MODULE_NOT_FOUND|Cannot find module/.test(r1.stderr);
console.log('[broken] exit=%s', r1.status);
console.log('[broken] stderr:', (r1.stderr || '').trim().split('\n')[0]);

const r2 = run(fixed);
const passed = r2.status === 0 && /\[OK\]/.test(r2.stdout);
console.log('[fixed]  exit=%s  stdout=%s', r2.status, (r2.stdout || '').trim());

if (process.argv.includes('--fixed-only')) {
  process.exit(passed ? 0 : 1);
}

if (!crashed || !passed) {
  console.error('\n验证失败：未同时满足「broken 崩溃」与「fixed 通过」');
  process.exit(1);
}
console.log('\n[PASS] 运行崩溃实验：本机能跑 ≠ 工程交付，依赖声明与最小验收条件生效。');
