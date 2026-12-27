'use strict';
// 声音事件通知模块：把合成事件转成通知记录（回放起点，零外部依赖）
const LEVEL_PREFIX = { critical: '[紧急]', warning: '[提醒]', info: '[信息]' };

/**
 * @param {{id:number, source:string, type:string, level:string, ts:number}[]} events
 * @returns {{id:number, message:string, level:string}[]}
 */
function notify(events) {
  if (!Array.isArray(events)) throw new TypeError('events 必须是数组');
  return events.map(e => {
    const prefix = LEVEL_PREFIX[e.level] || '[未知]';
    return { id: e.id, level: e.level, message: `${prefix} ${e.source} 触发 ${e.type}` };
  });
}

module.exports = { notify };
