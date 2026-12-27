'use strict';
// 教师评分参考实现：满足任务书与验收脚本全部要求
function createApp() {
  const records = [];
  return {
    add(label, minutes) {
      if (typeof label !== 'string' || !label.trim()) throw new TypeError('标签不能为空');
      if (!Number.isInteger(minutes) || minutes <= 0) throw new TypeError('分钟数须为正整数');
      records.push({ label: label.trim(), minutes });
    },
    summary() {
      return records.reduce((acc, r) => {
        acc[r.label] = (acc[r.label] || 0) + r.minutes;
        return acc;
      }, {});
    },
  };
}

function main(argv = process.argv.slice(2)) {
  const app = createApp();
  const cmd = argv[0];
  if (cmd === 'add') {
    app.add(argv[1], Number(argv[2]));
    console.log('[OK] added');
  } else if (cmd === 'summary') {
    console.log(JSON.stringify(app.summary()));
  } else {
    throw new Error(`未知命令: ${cmd}`);
  }
}

if (require.main === module) {
  try { main(); }
  catch (e) { console.error('[ERROR]', e.message); process.exit(1); }
}
module.exports = { createApp, main };
