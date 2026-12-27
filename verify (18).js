'use strict';
// W8 需求狂欢节裁剪：用「三不原则」+ 价值/复杂度矩阵锁定版本边界
const reqs = require('./requirements.json');

// 故障路径：接受所有「炫酷」需求 -> 复杂度爆炸、核心被淹没
const acceptedAll = reqs.filter(r => r.id !== 'R0');
const scopeAll = acceptedAll.reduce((s, r) => s + r.complexity, 0);
console.log('[broken] 接受全部新增需求：复杂度合计 =', scopeAll, '，核心功能被挤占');

// 治理：价值/复杂度比 + 三不原则 -> 只保留核心，其余写入 Issue 推迟/拒绝
const THREE_NO = [
  '绝不引入 3D / 重型可视化依赖',
  '绝不引入云端同步与账号体系',
  '绝不做与核心记录无关的主题定制',
];
console.log('[fixed] 三不原则：');
THREE_NO.forEach((r, i) => console.log(`   ${i + 1}. ${r}`));

const kept = reqs.filter(r => r.status === 'kept');
const cut = reqs.filter(r => r.status !== 'kept');
console.log('[fixed] 保留:', kept.map(r => r.title));
console.log('[fixed] 冻结/推迟（写入 GitLab Issue）:', cut.map(r => `${r.id}:${r.title}`));

const rejectionLetter = [
  '# 技术拒绝函（Issue 模板）',
  '## 需求', '（填写被拒/推迟需求）',
  '## 评估依据', '与三不原则冲突 / 价值复杂度比过低',
  '## 影响', '当前版本边界不受影响，详见 Milestone',
  '## 结论', '推迟至后续版本或不予采纳',
].join('\n');
require('fs').writeFileSync(require('path').join(__dirname, 'ISSUE_TEMPLATE.md'), rejectionLetter + '\n');

if (kept.length !== 1 || cut.length !== 3 || !rejectionLetter.includes('技术拒绝函')) {
  console.error('[FAIL]'); process.exit(1);
}
console.log('\n[PASS] 需求狂欢节裁剪：以三不原则与 Issue 锁定版本边界，抑制范围蔓延');
