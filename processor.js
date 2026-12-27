// 故障场景：数据处理模块（另一个 AI 独立生成）按"平面字典"直接取值
// 与 collector 的嵌套结构静默不一致 -> 联调时 TypeError 崩溃
const { collect } = require('./collector');
function process() {
  const data = collect();
  // 期望 data.user_id 与 data.timestamp，实际是 data.user.id 与 data.ts
  return `用户 ${data.user_id.toUpperCase()} 于 ${data.timestamp} 得分 ${data.score}`;
}
module.exports = { process };
if (require.main === module) console.log(process());
