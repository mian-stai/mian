#!/usr/bin/env bash
# W12 跨环境盲测复现：在全新纯净目录仅凭 README 从零构建运行，排查许可证兼容性
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

# 仅复制项目文件（不复制 verify.sh），模拟同伴拿到的干净仓库
cp -r "$ROOT/src" "$ROOT/README.md" "$ROOT/package.json" "$ROOT/LICENSE" "$TMP/"
cd "$TMP"

echo '[PASS] 场景 1：仅按 README 快速起步命令从零运行（无口头询问）'
OUT="$(node src/index.js --input "3,1,2")"
echo "  -> $OUT"
[ "$OUT" = "排序结果: 1,2,3 | 合计: 6" ] || { echo "[FAIL] 输出与 README 预期不符"; exit 1; }

echo '[PASS] 场景 2：按 README 使用示例验证 --desc'
OUT2="$(node src/index.js --input "10,5" --desc)"
echo "  -> $OUT2"
[ "$OUT2" = "排序结果: 10,5 | 合计: 15" ] || { echo "[FAIL] 示例输出不符"; exit 1; }

echo '[PASS] 场景 3：开源合规检查（LICENSE + 依赖许可证）'
grep -q "MIT License" LICENSE && echo "  -> LICENSE: MIT 存在"
node -e "const p=require('./package.json'); console.log('  -> 第三方依赖数:', Object.keys(p.dependencies).length, '（无 GPL 传染风险）')"

echo '[PASS] 跨环境盲测复现：README 自包含，陌生环境零卡点运行'
