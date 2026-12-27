'use strict';
// 重构后：高内聚、低耦合、消除魔法数字与全局可变状态
const DEFAULT_TAX_RATE = 0.06;

function clampNonNegative(n) {
  return n < 0 ? 0 : n;
}

function subtotal(prices) {
  return prices.reduce((s, p) => s + clampNonNegative(p), 0);
}

/**
 * 计算报价单；与 legacy.calc 保持完全相同的输入输出契约
 * @param {number[]} prices
 * @param {number} [taxRate]
 */
function quote(prices, taxRate = DEFAULT_TAX_RATE) {
  const sub = subtotal(prices);
  const tax = sub * taxRate;
  return { subtotal: sub, tax, total: sub + tax };
}

module.exports = { quote, subtotal, DEFAULT_TAX_RATE };
