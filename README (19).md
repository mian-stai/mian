# W9 静默冲突与集成陷阱（Micro Code Experiment）

> 对应命题：《削足适履》（Ten Pounds in a Five-Pound Sack）与系统集成——文本合并成功不等于行为逻辑正确。
> 中心问题：当 Git 提示自动合并无冲突（Auto-merge passed）时，为什么依然可能潜藏严重业务逻辑崩溃？Code Review 不可替代的价值何在？

## 复现

```bash
bash verify.sh
```

脚本在临时仓库构造经典场景：

- 基线：`formatAmount(value, decimals)`，第二参是「小数位数」；
- `branch-a` 改 `format.js`：把第二参语义改为「货币符号 prefix」；
- `branch-b` 改 `app.js`：按旧语义新增 `formatAmount(99.9, 0)`（0 位小数）调用；
- 两分支改**不同文件** → `git merge` 三方合并成功、零文本冲突；
- 但运行 `test.js` 期望 `¥100`，实际输出 `099.90`（数字 0 被当成货币前缀拼接）——静默逻辑错误。

## 观察点

- 为什么 `Auto-merge passed` 不能作为集成验收标准？
- 文本合并与逻辑正确性之间的鸿沟靠什么填补？

## 治理手段

- GitLab MR 工作流 + 同伴 Code Review；
- 评审清单重点检查「函数参数语义变更」「跨分支逻辑叠加」；
- 自动化测试是集成验收的硬性门槛。

## 三不原则示例

1. 绝不把「git merge 无冲突」等同于「集成成功」；
2. 绝不在修改函数参数语义时不通知调用方并补齐测试；
3. 绝不跳过 MR 直接向主干推送跨分支改动。

## Git 落点

`git checkout -b` → 各自提交 → `git merge` → 运行 `test.js` → 发起 MR + 评审清单。

## 验收

`bash verify.sh` 输出 `[PASS]` 三段，并生成 `REVIEW_CHECKLIST.md`。
