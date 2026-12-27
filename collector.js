// 故障场景：数据采集模块（AI 独立生成）输出嵌套结构
function collect() {
  return { user: { id: 42, name: 'Ada' }, ts: 1700000000000, score: 88 };
}
module.exports = { collect };
