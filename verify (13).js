'use strict';
// W6 多智能体并发污染灾难：模拟两个并行 AI 会话对同一文件的冲突修改
// broken: 并行合入 -> 重名覆盖 / 全局冲突 / 语法错乱
// fixed:  串行任务拆解 + 单点审查 -> 干净交付
const vm = require('vm');

const base = `let cache = {};
function compute(x) { return x * 2; }
`;

// AI 会话 A：做性能优化，引入了同名 cache 与全局 mutate
const patchA = `let cache = new Map();
function compute(x) { if (cache.has(x)) return cache.get(x); const r = x * 2; cache.set(x, r); return r; }
globalThis.compute = compute;
`;
// AI 会话 B：增加错误捕获，也重写了 cache 与 compute
const patchB = `let cache = [];
function compute(x) { try { if (x < 0) throw new Error('neg'); return x * 2; } catch (e) { cache.push(e); return 0; } }
function compute(x) { return Math.abs(x) * 2; } // 重复声明
`;

console.log('=== 故障路径：两个并行 AI 的补丁直接拼接 ===');
const merged = patchA + '\n' + patchB;
try {
  new vm.Script(merged);
  console.log('[unexpected] 语法未报错');
} catch (e) {
  console.log('[broken] 语法错乱:', e.name, '-', e.message);
}

console.log('\n=== 修复路径：串行任务拆解 + 单点审查 ===');
const step1 = `let cache = new Map();
function compute(x) {
  if (x < 0) return 0;                 // 来自 B 的错误处理，经人工评审收敛
  if (cache.has(x)) return cache.get(x); // 来自 A 的性能优化
  const r = x * 2;
  cache.set(x, r);
  return r;
}
`;
const ctx = {};
vm.createContext(ctx);
new vm.Script(step1).runInContext(ctx);
const check = (ctx.compute(3) === 6 && ctx.compute(-1) === 0 && ctx.compute(3) === 6);
console.log('[fixed] 串行合入后 compute(3)=6, compute(-1)=0, 缓存命中正常:', check);

if (!check) { console.error('[FAIL]'); process.exit(1); }
console.log('\n[PASS] 多智能体并发污染灾难：单工作区串行审查 + 范围锁定纪律生效');
