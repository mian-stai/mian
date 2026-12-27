'use strict';
// 人类评审后的正确修复：只改边界分支，不动公共 sum，无副作用
function sum(list) {
  return list.reduce((s, x) => s + x, 0);
}
function average(list) {
  if (list.length === 0) return 0;
  return sum(list) / list.length;
}
module.exports = { average, sum };
