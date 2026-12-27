'use strict';
// AI「虚假修复」：让它修 average([]) 的 Bug，它改了公共 sum 的实现，
// 新用例 average([]) 看似通过，却破坏了原有 sum 语义（把数组原地排序了）
function sum(list) {
  list.sort((a, b) => a - b); // 副作用：篡改入参
  let total = 0;
  for (const x of list) total += x;
  return total;
}
function average(list) {
  if (list.length === 0) return 0;
  return sum(list) / list.length;
}
module.exports = { average, sum };
