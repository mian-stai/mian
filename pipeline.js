'use strict';
// 修复方案：采集端与处理端共同遵守 contract.json，联调前先做契约校验
const { validate } = require('./validate');

function collect() {
  // 统一字段命名（驼峰）、毫秒时间戳、score 范围，与契约一致
  return { userId: 42, timestamp: 1700000000000, score: 88 };
}

function process(data = collect()) {
  const errors = validate(data);
  if (errors.length) throw new Error('契约校验失败:\n - ' + errors.join('\n - '));
  return `用户 ${data.userId} 于 ${data.timestamp} 得分 ${data.score}`;
}

if (require.main === module) console.log('[OK]', process());
module.exports = { collect, process, validate };
