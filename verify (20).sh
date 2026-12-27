#!/usr/bin/env bash
# W9 静默冲突与集成陷阱：两分支改不同文件 -> Git 三方合并成功 -> 运行测试触发静默逻辑错误
set -euo pipefail
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cd "$TMP"

git init -q -b main
git config user.email "student@example.edu"
git config user.name "Student"

cat > format.js <<'EOF'
// 第二参语义：小数位数 decimals
function formatAmount(value, decimals) {
  return '¥' + value.toFixed(decimals);
}
module.exports = { formatAmount };
EOF
cat > app.js <<'EOF'
const { formatAmount } = require('./format.js');
console.log('汇总:', formatAmount(99.9, 0));
EOF
cat > test.js <<'EOF'
const assert = require('assert');
const { formatAmount } = require('./format.js');
assert.strictEqual(formatAmount(99.9, 0), '¥100');
console.log('[OK] 格式化正确');
EOF
git add . && git commit -q -m "init"

# A 分支：改变 format.js 第二参语义（decimals -> prefix 货币符号）
git checkout -q -b branch-a
cat > format.js <<'EOF'
// 第二参语义：货币符号 prefix
function formatAmount(value, prefix = '¥') {
  return prefix + value.toFixed(2);
}
module.exports = { formatAmount };
EOF
git commit -qam "branch-a: second arg becomes currency prefix"

# B 分支：在 app.js 新增一个按旧语义（0 位小数）的调用点
git checkout -q main
git checkout -q -b branch-b
cat > app.js <<'EOF'
const { formatAmount } = require('./format.js');
console.log('汇总:', formatAmount(99.9, 0));
console.log('整数展示:', formatAmount(99.9, 0));
EOF
git commit -qam "branch-b: add integer display call"

echo '[PASS] 场景 1：Git 自动三方合并（改不同文件，无文本冲突）'
git checkout -q main
git merge --no-edit -q branch-a >/dev/null
git merge --no-edit -q branch-b >/dev/null
echo "  -> Auto-merge passed，Git 未报任何冲突"
echo "  -> app.js 实际输出：$(node app.js | tr '\n' ' ')"

echo '[PASS] 场景 2：运行测试暴露静默逻辑错误'
if node test.js > "$TMP/test.log" 2>&1; then
  echo "[FAIL] 预期应触发静默错误"; exit 1
fi
echo "  -> 静默故障复现：期望 ¥100，实际 $(node -e "console.log(require('./format.js').formatAmount(99.9,0))")"

echo '[PASS] 场景 3：MR + Code Review 清单拦截'
cat > REVIEW_CHECKLIST.md <<'EOF'
- [ ] 改动是否改变了函数参数的语义（类型 / 默认值含义）？
- [ ] 是否运行了自动化测试，而非仅看 git merge 是否成功？
- [ ] 是否存在「文本无冲突但逻辑冲突」的跨分支叠加？
EOF
echo "  -> 已在评审清单中加入「参数语义变更」检查项"
echo '[PASS] 静默冲突与集成陷阱：文本合并 ≠ 逻辑正确，Code Review 不可替代'
