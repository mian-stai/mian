# 微实验合集（Micro Code Experiments）

来源：[AI 教研室 · 课程与教学](https://ai.openkub.com) —「人机协同编程与工作流基础」「AI 工作流与开源工程」两门课程中的**共同微实验**。

本仓库把课程设计里的每一个微实验落成**可直接运行、可复现故障、可验证修复**的终端项目。每个实验遵循同一套结构：

```
wXX-名称/
├── README.md        # 命题、故障现象、复现步骤、观察点、治理手段、验收标准
├── broken/          # 故障场景：亲手触发典型工程崩溃
├── fixed/           # 修复方案：应用治理方法后的正确版本
└── verify.*         # 一键验证脚本（复现 / 修复对照）
```

## 教学架构

课程采用「**共同微实验暴露问题 ＋ 自选作品持续迭代**」的双层架构：微实验在课堂暴露典型的工程崩溃（接口断裂、多智能体冲突、回归失效等），学生把学到的治理方法立即迁移到自己的作品中。

每 4 学时（180 分钟）循环：引出困境 15 → 问题与预测 20 → **基线实践（跑微实验）15** → 原理讲授 20 → 自选迁移 35 → 过程讲评 20 → 深化验证 40 → 复盘 15。

## 三不原则（Out-of-Scope Rule）

第 3 周立项时必须明确列出「本项目当前绝不做的三件事」，对抗过早优化与功能膨胀。每个实验的 README 都给出对应的边界声明示例。

## 5 阶段人机协同证据链

```
Intent → AI Plan → Human Review → Git Diff → Final Verdict
```

所有实验的提交与验证记录都应能回溯这条证据链，拒绝虚构记录。

## 环境要求

- Node.js ≥ 18（推荐 22，验收入口为 `node` / `npm`）
- Git ≥ 2.30（含 `git restore`、`git worktree`）
- 无需任何第三方 npm 依赖；全部使用标准库与本地文件，可在断网环境运行

## 目录索引

| 周次 | 对应《人月神话》命题 | 微实验 | 目录 |
|---|---|---|---|
| W1 | 焦油坑 | 运行崩溃实验 | [w01-run-crash](w01-run-crash/) |
| W2 | 没有银弹 | 覆盖灾难与安全恢复 | [w02-overwrite-restore](w02-overwrite-restore/) |
| W3 | Git 诞生史 / 分布式协作 | 并发推送冲突碰撞 | [w03-push-conflict](w03-push-conflict/) |
| W4 | 外科手术式团队 | 双分支方案决斗 | [w04-branch-duel](w04-branch-duel/) |
| W5 | 概念完整性 | Schema 契约断裂惨剧 | [w05-schema-contract](w05-schema-contract/) |
| W6 | AI 时代的布鲁克斯法则 | 多智能体并发污染灾难 | [w06-multi-agent-pollution](w06-multi-agent-pollution/) |
| W7 | 巴别塔 / 上下文工程 | 盲人摸象交接实验 | [w07-blind-handoff](w07-blind-handoff/) |
| W8 | 画蛇添足 | 需求狂欢节裁剪 | [w08-scope-creep](w08-scope-creep/) |
| W9 | 削足适履 | 静默冲突与集成陷阱 | [w09-silent-conflict](w09-silent-conflict/) |
| W10 | 缺陷连锁 / 回归测试 | 虚假修复与回归狙击 | [w10-false-fix-regression](w10-false-fix-regression/) |
| W11 | 祸起萧墙 | 虚实进度对比 | [w11-progress-reality](w11-progress-reality/) |
| W12 | 文档即系统 / 开源合规 | 跨环境盲测复现 | [w12-readme-blind-test](w12-readme-blind-test/) |
| W13 | 抛弃型原型 / 技术债务 | 重构早期代码 | [w13-refactor-debt](w13-refactor-debt/) |
| W14 | 成果封包与迁移验证 | 期末综合实操考核脚手架 | [w14-final-assessment](w14-final-assessment/) |
| 跨课 | AI 工作流与开源工程 W1—W2 | 共同微实验：声音事件通知模块 | [shared-sound-event](shared-sound-event/) |

## 一键验证

```bash
node verify-all.js          # 依次运行全部实验的故障复现与修复验证
```

每个实验也可单独进入目录运行 `node verify.js`（或 `bash verify.sh`）。

## 安全与脱敏红线

严禁将真实 API 密钥、个人敏感数据或未授权资源写入代码库或上传公网。所有实验均为本地合成场景，不含真实凭证。

## 许可

MIT（见 [LICENSE](LICENSE)）。
