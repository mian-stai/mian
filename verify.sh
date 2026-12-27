#!/usr/bin/env bash
# W2 覆盖灾难与安全恢复：在临时目录完整复现「最终版_v2」混乱覆盖 -> Git 原子提交 -> 精确恢复
set -euo pipefail

ROOT="$(cd "$(dirname "$0")" && pwd)"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

cd "$TMP"
git init -q
git config user.email "student@example.edu"
git config user.name "Student"

echo '[PASS] 场景 1：混乱保存多份「最终版」导致覆盖丢失'
cat > app.js <<'EOF'
function core(a, b) { return a + b; }
module.exports = { core };
EOF
# 反复手工另存，最终误删核心函数
cp app.js "最终版_v1.js"
cp app.js "最终版_v2_修改.js"
echo '// 误操作：整段被覆盖为空壳' > app.js
if node -e "require('./app.js').core(1,2)"; then
  echo "[FAIL] 预期应崩溃"; exit 1
else
  echo "  -> 覆盖灾难复现：core 丢失，程序已无法工作"
fi

echo '[PASS] 场景 2：Git 原子提交 + git restore --worktree 受控恢复'
# 先建立一个干净基线提交
git checkout -- app.js 2>/dev/null || true
cat > app.js <<'EOF'
function core(a, b) { return a + b; }
module.exports = { core };
EOF
git add app.js && git commit -q -m "w2: baseline core() (Intent→Plan→Review→Diff→Verdict)"
# 制造一次误改并观察 git diff
echo 'function core(a, b) { return a - b; }' > app.js
echo "  -> git diff 观察未暂存变化："
git diff --stat
# 精确恢复单个文件
git restore --worktree app.js
RESULT="$(node -e "console.log(require('./app.js').core(2,3))")"
[ "$RESULT" = "5" ] || { echo "[FAIL] 恢复后 core(2,3) 应为 5，实际 $RESULT"; exit 1; }
echo "  -> 恢复后 core(2,3)=$RESULT，一致性校验通过"
echo '[PASS] 覆盖灾难与安全恢复：原子提交 + 非破坏性恢复生效'
