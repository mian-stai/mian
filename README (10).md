# W5 Schema 契约断裂惨剧（Micro Code Experiment）

> 对应命题：《概念完整性》——体系结构设计者（Architect）与接口契约的决定性。
> 中心问题：为什么各模块单测全过，联调时却全面崩溃？AI 秒级生成代码时代，接口契约为何更关键？

## 复现

```bash
node verify.js
```

- `broken/collector.js` 输出嵌套结构 `{ user: { id }, ts, score }`；
- `broken/processor.js` 按平面键 `data.user_id.toUpperCase()` 取值；
- 联调触发 `TypeError: Cannot read properties of undefined (reading 'toUpperCase')`。

## 观察点

- 两个模块各自单测都「通过」，为什么合起来就崩？
- 字段命名（`userId` vs `user_id`）、时间戳单位、异常状态码该由谁先定义？

## 治理手段（`fixed/`）

1. `contract.json` 定义统一 JSON Schema（驼峰字段、毫秒时间戳、score 范围、禁止额外字段）；
2. `validate.js` 在联调前执行契约校验，旧结构在进入处理逻辑前即被拦截；
3. `pipeline.js` 采集与处理共同遵守同一契约。

## 三不原则示例

1. 绝不让两个 AI 会话在「无契约」的情况下分别生成对接模块；
2. 绝不用 `?.` 可选链掩盖字段命名不一致；
3. 绝不在契约未定稿前开始联调。

## Git 落点

先提交 `contract.json`（契约先行），再各自实现模块；契约变更走评审。

## 验收

`node verify.js` 输出 `[PASS]`，且 broken 报 TypeError、契约校验拦截旧结构 ≥3 处错误。
