'use strict';
// 既有功能完备，但存在一个边界 Bug：average([]) 返回 NaN 而非 0
function average(list) {
  if (list.length === 0) return NaN; // 边界 Bug
  return list.reduce((s, x) => s + x, 0) / list.length;
}
function sum(list) {
  return list.reduce((s, x) => s + x, 0);
}
module.exports = { average, sum };
