'use strict';
// 待修复缺陷：addRecord 未校验 minutes 是否为正数，导致脏数据进入汇总
function addRecord(records, date, minutes) {
  return records.concat({ date, minutes });
}
function totalMinutes(records) {
  return records.reduce((s, r) => s + r.minutes, 0);
}
module.exports = { addRecord, totalMinutes };
