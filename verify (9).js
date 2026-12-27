'use strict';
const { spawnSync } = require('child_process');
const path = require('path');
const broken = spawnSync(process.execPath, ['-e',
  "const p=require('./broken/parse.js'); console.log('parseC:',JSON.stringify(p.parseC('New York, Los Angeles')));"
], { cwd: __dirname, encoding: 'utf8' });
console.log('[broken] parseC 静默吞掉词内空格:', broken.stdout.trim());
const fixed = spawnSync(process.execPath, [path.join(__dirname, 'fixed', 'benchmark.js')], { encoding: 'utf8' });
console.log(fixed.stdout.trim());
if (fixed.status !== 0 || !/\[DECISION\]/.test(fixed.stdout)) {
  console.error(fixed.stderr); process.exit(1);
}
console.log('\n[PASS] 双分支方案决斗：基于统一基准指标做证据化合并取舍');
