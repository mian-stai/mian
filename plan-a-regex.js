'use strict';
// 特性分支 feat/plan-a-regex：正则提取，保留词内空格
function parse(text) {
  if (typeof text !== 'string') throw new TypeError('text 必须是字符串');
  return (text.match(/[^,]+/g) || []).map(s => s.trim());
}
module.exports = { parse };
