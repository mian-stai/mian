'use strict';
// W11 虚实进度对比：口头汇报 vs 不可伪造的工程证据（自动化测试通过率 + 原子 commit）
const { spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

function git(args, cwd) {
  return spawnSync('git', args, { cwd, encoding: 'utf8' });
}

const dirA = path.join(__dirname, 'group-a-口头汇报');
const dirB = path.join(__dirname, 'group-b-证据驱动');

// A 组：只有草稿和口头「差不多快做完了」，无测试、无提交
const hasTestsA = fs.existsSync(path.join(dirA, 'test.js'));
console.log('A 组（口头汇报）: 测试文件=%s, 原子提交=0, 结论="差不多快做完了"', hasTestsA);

// B 组：在临时目录重建原子提交树 + 跑测试
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'w11-'));
try {
  fs.copyFileSync(path.join(dirB, 'progress.js'), path.join(tmp, 'progress.js'));
  fs.copyFileSync(path.join(dirB, 'test.js'), path.join(tmp, 'test.js'));
  git(['init', '-q', '-b', 'main'], tmp);
  git(['config', 'user.email', 'student@example.edu'], tmp);
  git(['config', 'user.name', 'Student'], tmp);
  git(['add', 'progress.js'], tmp);
  git(['commit', '-q', '-m', 'w11: milestone-1 完成输入校验 (DoD)'], tmp);
  git(['add', 'test.js'], tmp);
  git(['commit', '-q', '-m', 'w11: milestone-2 补齐回归测试并全绿'], tmp);

  const testB = spawnSync(process.execPath, [path.join(tmp, 'test.js')], { encoding: 'utf8' });
  const logB = git(['log', '--oneline'], tmp).stdout.trim();
  const commitsB = logB.split('\n').filter(Boolean).length;
  console.log('B 组（证据驱动）: 测试=%s, 原子提交=%d', testB.stdout.trim(), commitsB);
  console.log('  -> B 组提交历史:');
  console.log(logB.split('\n').map(l => '     ' + l).join('\n'));

  const ok = !hasTestsA && testB.status === 0 && commitsB >= 2;
  if (!ok) { console.error('[FAIL]'); process.exit(1); }
  console.log('\n[PASS] 虚实进度对比：提交历史与通过率是唯一真理源，可拆解为可验收微型里程碑');
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
