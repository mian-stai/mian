# W6 多智能体并发污染灾难（Micro Code Experiment）

> 对应命题：AI 时代的《布鲁克斯法则》——盲目增加 AI 智能体并发不会线性加速，反而带来上下文污染与幻觉叠加。
> 中心问题：当盲目开启多个 AI 智能体并发生成代码时，为什么整体进度没加速，反而引发上下文漂移、命名混乱与严重返工？

## 复现

```bash
node verify.js
```

- 故障路径：模拟 AI 会话 A（性能优化，引入 `cache = new Map()` 与全局赋值）与 AI 会话 B（错误捕获，重写 `cache = []` 并重复声明 `compute`）同时改同一文件，直接拼接后触发 `SyntaxError: Identifier 'compute' has already been declared`；
- 修复路径：拆成「单次修改清单」串行执行，人工评审把两个意图收敛到一个干净的 `compute`，并验证缓存与边界行为。

## 观察点

- 对比两种模式的时间与返工开销：并发看似的「快」被合并冲突与调试抵消；
- 哪些任务可并行、哪些必须串行依赖？

## 治理手段

- 单工作区串行交互纪律；
- 「单次修改清单」：一次只让 AI 聚焦一个明确的小任务，杜绝大范围模糊指令；
- 每条改动落到 Human Review + Git Diff 证据链。

## 三不原则示例

1. 绝不在多个 AI 会话中并发写入同一工作区；
2. 绝不用「帮我优化一下并顺便加错误处理」这类复合模糊指令；
3. 绝不跳过人工审查直接合入 AI 输出。

## Git 落点

每个小任务一个原子提交，提交信息标注 Intent→Plan→Review→Diff→Verdict。

## 验收

`node verify.js` 输出 `[PASS]`，且 broken 报 SyntaxError、fixed 行为校验通过。
