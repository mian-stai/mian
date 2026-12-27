# W1 运行崩溃实验（Micro Code Experiment）

> 对应命题：《焦油坑》——单个临时脚本与编程系统产品之间 9 倍工程鸿沟。
> 中心问题：本地电脑能跑通，与「可以交接给同伴运行」之间存在哪些本质鸿沟？

## 复现

```bash
node verify.js
```

`broken/stats.js` 依赖一个本机可能装过、但项目未声明的第三方包 `chalk`。在缺少该依赖的干净环境中直接运行，触发 `MODULE_NOT_FOUND`：

```
Error: Cannot find module 'chalk'
```

## 观察点

- 为什么「在我的机器上能跑」不等于工程交付？
- 人类在 AI 生成代码后，必须确定哪些**可观察的验收契约**？

## 治理手段（`fixed/`）

1. 移除未声明的全局依赖，改为零依赖自包含实现；
2. `package.json` 声明 `engines` 与 `dependencies: {}`，明确运行边界；
3. 对输入做类型校验，给出最小验收条件（非空数组、有限数值）。

## 三不原则示例

1. 绝不引入未声明的全局依赖或「万能工具包」；
2. 绝不用 `try/catch` 吞掉模块缺失错误后继续运行；
3. 绝不把「本机可运行」当作「可交接」的验收标准。

## Git 落点

`git init` → 首个原子提交 → 提交信息写明 Intent→Plan→Review→Diff→Verdict。

## 验收

`node verify.js` 输出 `[PASS]`，即 broken 稳定崩溃、fixed 稳定通过。
