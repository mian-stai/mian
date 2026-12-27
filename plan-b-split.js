'use strict';
// 特性分支 feat/plan-b-split：split + trim，语义最直观
function parse(text) {
  if (typeof text !== 'string') throw new TypeError('text 必须是字符串');
  return text.split(',').map(s => s.trim()).filter(Boolean);
}
module.exports = { parse };
