'use strict';
// 统一基准测试输入 + 方案选型矩阵（正确性 / 性能 / 代码清晰度）
const assert = require('assert');
const planA = require('./plan-a-regex');
const planB = require('./plan-b-split');

const CASES = [
  ['a, b, c', ['a', 'b', 'c']],
  [' hello , world ', ['hello', 'world']],
  ['New York, Los Angeles', ['New York', 'Los Angeles']], // 词内空格不能被吞
  ['', []],
  ['only-one', ['only-one']],
];

function evaluate(name, impl) {
  let correct = true;
  let detail = '';
  for (const [input, expected] of CASES) {
    try {
      assert.deepStrictEqual(impl.parse(input), expected);
    } catch (e) {
      correct = false;
      detail = `失败于 ${JSON.stringify(input)} -> ${JSON.stringify(impl.parse(input))}`;
      break;
    }
  }
  const N = 20000;
  const t0 = process.hrtime.bigint();
  for (let i = 0; i < N; i++) impl.parse('New York, Los Angeles, Tokyo');
  const ms = Number(process.hrtime.bigint() - t0) / 1e6;
  return { name, correct, ms: +ms.toFixed(2), lines: require('fs').readFileSync(__dirname + '/' + (name === 'plan-a-regex' ? 'plan-a-regex.js' : 'plan-b-split.js'), 'utf8').trim().split('\n').length, detail };
}

const results = [evaluate('plan-a-regex', planA), evaluate('plan-b-split', planB)];
console.table(results);
const winner = results.filter(r => r.correct).sort((a, b) => a.lines - b.lines || a.ms - b.ms)[0];
console.log('[DECISION] 优胜方案:', winner.name, '（正确 + 更简洁 + 性能达标），合入主干并删除废弃分支');
module.exports = { results, winner };
