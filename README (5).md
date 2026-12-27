# W2 覆盖灾难与安全恢复（Micro Code Experiment）

> 对应命题：《没有银弹》——本质复杂性与偶然复杂性；版本快照与状态追踪。
> 中心问题：怎样既保留大胆探索的自由，又能精准知道改动了什么、为什么改，并在误操作时安全回退？

## 复现

```bash
bash verify.sh
```

脚本在临时目录完整跑通三段：

1. **覆盖灾难**：模拟手动保存 `最终版_v1.js`、`最终版_v2_修改.js`，误把 `app.js` 覆盖为空壳，调用 `core()` 崩溃；
2. **状态追踪**：建立 Git 基线提交，误改后用 `git diff --stat` 观察未暂存变化；
3. **受控恢复**：`git restore --worktree app.js` 精确恢复单文件，验证 `core(2,3) === 5`。

## 观察点

- 「保存」与「提交」的本质区别是什么？
- 为什么 `git restore --worktree` 是非破坏性、可预测的恢复，而翻找「最终版_v2」不是？

## 治理手段

- 原子提交（Atomic Commit）：一次提交只表达一个完整意图；
- `git diff` 先看差异再决定动作；
- `git restore --worktree <file>` 精确恢复单个被误改文件。

## 三不原则示例

1. 绝不使用「最终版 / 真的最终版 / 改好了」这类文件名做版本管理；
2. 绝不在未查看 `git diff` 的情况下直接覆盖或 `git checkout`；
3. 绝不用 `git reset --hard` 处理单文件误改（会连带丢弃其他未提交改动）。

## Git 落点

`git init` → `git add` → `git commit -m "w2: baseline ..."` → `git diff` → `git restore --worktree`。

## 验收

`bash verify.sh` 输出 `[PASS]`，且最终 `core(2,3)=5`。
