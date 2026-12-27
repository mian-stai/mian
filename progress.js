'use strict';
// 可验收里程碑成果：带输入校验的进度计算函数
function completionRate(done, total) {
  if (!Number.isInteger(total) || total <= 0) throw new TypeError('total 必须为正整数');
  if (!Number.isInteger(done) || done < 0 || done > total) throw new TypeError('done 非法');
  return done / total;
}
module.exports = { completionRate };
