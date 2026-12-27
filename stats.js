// 故障场景：同伴把这份脚本拷给你，直接 node stats.js 运行。
// 它依赖一个"我电脑上装过"的全局包 chalk，但项目里没有任何依赖声明。
// 在干净环境（未安装 chalk）中会直接抛出 MODULE_NOT_FOUND。
const chalk = require('chalk');

function summarize(records) {
  const total = records.reduce((s, r) => s + r.duration, 0);
  const avg = total / records.length;
  return chalk.green(`共 ${records.length} 条，平均时长 ${avg.toFixed(1)} 分钟`);
}

const sample = [
  { task: '需求梳理', duration: 25 },
  { task: '接口联调', duration: 40 },
  { task: '回归验证', duration: 15 },
];
console.log(summarize(sample));
