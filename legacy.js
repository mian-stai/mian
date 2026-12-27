// 第 1 周写下的混沌逻辑：全局变量、重复代码、魔法数字、职责混杂
let LOG = [];
let TAX = 0.06;

function calc(raw) {
  let total = 0;
  for (let i = 0; i < raw.length; i++) {
    let p = raw[i];
    if (p < 0) p = 0;
    total = total + p;
  }
  const obj = { subtotal: total, tax: total * 0.06, total: total + total * 0.06 };
  LOG.push('calc called');
  return obj;
}
function calc2(raw) {
  let total = 0;
  for (let i = 0; i < raw.length; i++) {
    let p = raw[i];
    if (p < 0) p = 0;
    total = total + p;
  }
  return { subtotal: total, tax: total * TAX, total: total + total * TAX };
}
function getLog() { return LOG; }
module.exports = { calc, calc2, getLog };
