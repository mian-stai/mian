'use strict';
// 修复方案：移除未声明的全局依赖，改为零依赖自包含实现。
// 明确输入输出契约，并在启动时校验最小验收条件。

/**
 * @param {{task: string, duration: number}[]} records
 * @returns {string}
 */
function summarize(records) {
  if (!Array.isArray(records) || records.length === 0) {
    throw new TypeError('records 必须是非空数组');
  }
  for (const r of records) {
    if (typeof r.duration !== 'number' || !Number.isFinite(r.duration)) {
      throw new TypeError(`非法时长: ${JSON.stringify(r)}`);
    }
  }
  const total = records.reduce((s, r) => s + r.duration, 0);
  const avg = total / records.length;
  return `[OK] 共 ${records.length} 条，平均时长 ${avg.toFixed(1)} 分钟`;
}

if (require.main === module) {
  const sample = [
    { task: '需求梳理', duration: 25 },
    { task: '接口联调', duration: 40 },
    { task: '回归验证', duration: 15 },
  ];
  console.log(summarize(sample));
}

module.exports = { summarize };
