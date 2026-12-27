'use strict';
// 一键运行全部微实验的故障复现与修复验证
const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const EXPERIMENTS = [
  ['W01 运行崩溃实验', 'w01-run-crash', 'node', ['verify.js']],
  ['W02 覆盖灾难与安全恢复', 'w02-overwrite-restore', 'bash', ['verify.sh']],
  ['W03 并发推送冲突碰撞', 'w03-push-conflict', 'bash', ['verify.sh']],
  ['W04 双分支方案决斗', 'w04-branch-duel', 'node', ['verify.js']],
  ['W05 Schema 契约断裂惨剧', 'w05-schema-contract', 'node', ['verify.js']],
  ['W06 多智能体并发污染灾难', 'w06-multi-agent-pollution', 'node', ['verify.js']],
  ['W07 盲人摸象交接实验', 'w07-blind-handoff', 'node', ['verify.js']],
  ['W08 需求狂欢节裁剪', 'w08-scope-creep', 'node', ['verify.js']],
  ['W09 静默冲突与集成陷阱', 'w09-silent-conflict', 'bash', ['verify.sh']],
  ['W10 虚假修复与回归狙击', 'w10-false-fix-regression', 'node', ['verify.js']],
  ['W11 虚实进度对比', 'w11-progress-reality', 'node', ['verify.js']],
  ['W12 跨环境盲测复现', 'w12-readme-blind-test', 'bash', ['verify.sh']],
  ['W13 重构早期代码', 'w13-refactor-debt', 'node', ['verify.js']],
  ['W14 期末综合实操（参考答案）', 'w14-final-assessment', 'node', ['verify.js', '--reference']],
  ['共同微实验 声音事件通知模块', 'shared-sound-event', 'node', ['verify.js']],
];

let pass = 0, fail = 0;
const failed = [];
for (const [name, dir, cmd, args] of EXPERIMENTS) {
  const cwd = path.join(__dirname, dir);
  const r = spawnSync(cmd, args, { cwd, encoding: 'utf8' });
  const ok = r.status === 0 && /\[PASS\]|\[OK\]/.test(r.stdout);
  console.log(`${ok ? '✅' : '❌'} ${name}`);
  if (ok) pass++;
  else { fail++; failed.push(name); console.log('   ', (r.stderr || r.stdout || '').trim().split('\n').slice(-3).join('\n    ')); }
}
console.log(`\n汇总: ${pass} 通过 / ${fail} 失败（共 ${EXPERIMENTS.length} 项）`);
if (fail) { console.error('失败项:', failed.join(', ')); process.exit(1); }
console.log('[PASS] 全部微实验验证通过');
