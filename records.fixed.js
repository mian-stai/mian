'use strict';
// 参考答案：依据 AGENTS.md 的接口规范补齐 minutes 正数校验
function addRecord(records, date, minutes) {
  if (typeof minutes !== 'number' || !Number.isFinite(minutes) || minutes <= 0) {
    throw new TypeError('minutes 必须为正数');
  }
  return records.concat({ date, minutes });
}
function totalMinutes(records) {
  return records.reduce((s, r) => s + r.minutes, 0);
}
module.exports = { addRecord, totalMinutes };
