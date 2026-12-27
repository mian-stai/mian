'use strict';
// 极简 CLI：按 README 的配置契约解析参数，排序并求和
function parseArgs(argv) {
  const args = { input: '', desc: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--input') args.input = argv[++i] || '';
    else if (argv[i] === '--desc') args.desc = true;
    else throw new Error(`未知参数: ${argv[i]}`);
  }
  if (!args.input) throw new Error('缺少必填参数 --input');
  return args;
}

function run(argv = process.argv.slice(2)) {
  const { input, desc } = parseArgs(argv);
  const nums = input.split(',').map(s => Number(s.trim()));
  if (nums.some(n => !Number.isFinite(n))) throw new Error('--input 必须是逗号分隔的数字');
  const sorted = nums.slice().sort((a, b) => desc ? b - a : a - b);
  const total = nums.reduce((s, n) => s + n, 0);
  return `排序结果: ${sorted.join(',')} | 合计: ${total}`;
}

if (require.main === module) {
  try { console.log(run()); }
  catch (e) { console.error('[ERROR]', e.message); process.exit(1); }
}
module.exports = { run };
