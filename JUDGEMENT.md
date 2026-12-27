# 判断依据模板（5 阶段证据链）

```
Intent        目标 + 验收条件：
AI Plan       AI 给出的修改计划：
Human Review  人类审阅与修订（指出风险/边界）：
Git Diff      原子提交 hash 与差异摘要：
Final Verdict 接受 / 驳回 + 依据（测试结果）：
```

## 示例（W2 重复抑制）

- **Intent**：critical 事件同一 source 在 3 条内只通知一次，保持 `notify(events)` 契约不变。
- **Final Verdict**：新增用例覆盖连续两条 `watch/fall_detected`，第二条被抑制 → 接受。

有依据的放弃决定也属于有效学习；实验未达预期时保留现象与原因，核心功能缺项仍需补做。
