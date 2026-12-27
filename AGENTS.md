# AGENTS.md — 项目交接卡（控制面文件）

## 项目意图
一个简易学习记录工具：按日期记录学习时长，支持查询与汇总。

## 三不原则（当前绝不做）
1. 绝不引入数据库或网络同步；
2. 绝不做图形界面；
3. 绝不加入用户账号系统。

## 接口规范
- `addRecord(records, date, minutes)`：向数组追加 `{date, minutes}`，`minutes` 必须为正数；返回新数组。
- `totalMinutes(records)`：返回总时长（number）。
- 数据文件：`data.json`，结构为 `[{ "date": "YYYY-MM-DD", "minutes": 30 }]`。

## 关键文件
- `src/records.js`：核心逻辑，唯一需要修改的文件。
- `verify.js`：测试运行命令见下。

## 运行测试命令
```bash
node verify.js
```
预期：全部断言通过，输出 `[OK]`。

## 已知约束
- Node.js ≥ 18，零第三方依赖；
- 禁止改动接口签名与 `data.json` 结构。
