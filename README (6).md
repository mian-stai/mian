# W3 并发推送冲突碰撞（Micro Code Experiment）

> 对应命题：Git 诞生史与分布式协作哲学——Linux 内核开发对集中式版本控制的颠覆。
> 中心问题：当团队成员各自拥有完整本地历史时，怎样既保持独立探索自主性，又维护协同统一秩序？

## 复现

```bash
bash verify.sh
```

脚本用本地裸仓库 `origin.git` 模拟 Alice 与 Bob 两个克隆：

1. Alice 修改 `config.json` 并推送成功；
2. Bob 基于旧基线修改同一文件并推送，遭遇 `[rejected] ... (non-fast-forward)`；
3. Bob `git fetch` → 查看远程状态 → 合并并按约定显式解决冲突 → 重新推送成功。

## 观察点

- 为什么 Git 拒绝非快进推送，而不是静默覆盖同伴的提交？
- 「三不原则」如何在立项时减少无谓的协同碰撞？

## 治理手段

- `git fetch` + `git status` 先看远程状态再决策；
- 冲突必须显式取舍并留痕，不允许强行 `push --force` 覆盖主干；
- 用「三不原则」声明本项目绝不做的三件事，界定边界。

## 三不原则示例

1. 绝不向受保护主干 `git push --force`；
2. 绝不在未 fetch 远程状态前合并他人的并行改动；
3. 绝不在不明确所有权约定的情况下共写同一配置文件。

## Git 落点

`git clone` → `git push` → `git fetch` → `git merge` → 冲突解决 → 重新 `git push`。

## 验收

`bash verify.sh` 输出 `[PASS]`，并打印拒推报错与最终远程内容。
