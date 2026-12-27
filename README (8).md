# W4 双分支方案决斗（Micro Code Experiment）

> 对应命题：《外科手术式团队》与增量原型——主干保护、特性分支与方案并行探索。
> 中心问题：面对不确定技术方案，如何不污染稳定主干，同时进行两套方案并行试验与客观取舍？

## 复现

```bash
node verify.js
```

- `broken/parse.js` 展示「不隔离、无基准、拍脑袋」的堆砌：其中 `parseC` 用 `replace(/\s/g,'')` 静默吞掉词内空格，正确性隐患肉眼难察；
- `fixed/` 提供两条特性分支 `feat/plan-a-regex` 与 `feat/plan-b-split`，加统一的 `benchmark.js`：
  - 正确性：5 组基准用例（含「New York, Los Angeles」词内空格）
  - 性能：2 万次解析耗时
  - 清晰度：代码行数

## 观察点

- 为什么「看起来差不多」不能作为合并依据？
- 主干保护（Protected Main）如何降低试验成本？

## 治理手段

- `git checkout -b feat/plan-a-regex` / `feat/plan-b-split` 各自独立实现；
- 预设选型矩阵 → 跑统一基准 → 依据证据合入优胜分支、安全删除废弃分支。

## 三不原则示例

1. 绝不直接在主干上试验未经验证的方案；
2. 绝不以「我觉得更快/更简洁」替代统一基准输入；
3. 绝不保留长期未合并的僵尸分支污染仓库。

## Git 落点

`git checkout -b feat/plan-a-regex` → 提交 → 切回主干 → `feat/plan-b-split` → `git diff` 对比 → `git merge` 优胜分支 → `git branch -d` 删除废弃分支。

## 验收

`node verify.js` 输出 `[DECISION]` 与 `[PASS]`。
