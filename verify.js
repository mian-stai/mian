'use strict';
// 回放起点验证：合成事件 -> 通知记录
const assert = require('assert');
const events = require('./events.json');
const { notify } = require('./notifier');

const out = notify(events);
console.log('回放起点：%d 条合成事件 -> %d 条通知', events.length, out.length);
out.forEach(n => console.log('  ', n.message));

assert.strictEqual(out.length, 5);
assert.strictEqual(out[0].level, 'critical');
assert.ok(out[0].message.includes('[紧急] watch 触发 fall_detected'));

// 契约校验：非法输入必须报错
assert.throws(() => notify(null), /数组/);

console.log('\n[PASS] 共同微实验回放起点：声音事件通知模块可运行，可进入 W2 最小修改');
