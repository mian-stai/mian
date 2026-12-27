'use strict';
// 统一脚手架：仅提供接口骨架，考生需补全实现
// 用法: node index.js add <标签> <分钟数> | node index.js summary

function createApp() {
  const records = [];
  return {
    add(label, minutes) {
      // TODO: 校验 minutes 为正整数，并追加 {label, minutes}
      throw new Error('NOT IMPLEMENTED: add');
    },
    summary() {
      // TODO: 按 label 汇总总时长，返回对象；空记录返回 {}
      throw new Error('NOT IMPLEMENTED: summary');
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
