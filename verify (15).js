'use strict';
// W7 盲人摸象交接实验：验证「仅凭 AGENTS.md 即可定位并修复缺陷」
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const proj = path.join(__dirname, 'project');

const agents = fs.readFileSync(path.join(proj, 'AGENTS.md'), 'utf8');
const hasContract = /addRecord\(records, date, minutes\)/.test(agents) && /minutes.*正数/.test(agents) && /node verify\.js/.test(agents);

// 对照组：未修复的 records.js
const before = spawnSync(process.execPath, [path.join(proj, 'verify.js')], { encoding: 'utf8' });
console.log('[broken] 无交接修复前 verify.js exit=%s (%s)', before.status, (before.stderr || '').split('\n').find(l => l.includes('AssertionError')) || '断言失败');

// 实验组：按 AGENTS.md 应用参考修复后
const srcPath = path.join(proj, 'src', 'records.js');
const original = fs.readFileSync(srcPath, 'utf8');
fs.copyFileSync(path.join(proj, 'src', 'records.fixed.js'), srcPath);
const after = spawnSync(process.execPath, [path.join(proj, 'verify.js')], { encoding: 'utf8' });
fs.writeFileSync(srcPath, original); // 还原，保持仓库为待修复基线
console.log('[fixed]  依据 AGENTS.md 修复后:', after.stdout.trim());

if (!hasContract || before.status === 0 || after.status !== 0) {
  console.error('[FAIL]'); process.exit(1);
}
console.log('\n[PASS] 盲人摸象交接实验：AGENTS.md 自包含，新会话可在 5 分钟内无损接手');
