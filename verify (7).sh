#!/usr/bin/env bash
# W3 并发推送冲突碰撞：本地裸仓库模拟两人同时推送 main -> [rejected - non-fast-forward]
set -euo pipefail
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
cd "$TMP"

git init -q --bare -b main origin.git
git clone -q origin.git alice 2>/dev/null
git -C alice config user.email "alice@example.edu"
git -C alice config user.name "Alice"
echo '{"version":1}' > alice/config.json
git -C alice add . && git -C alice commit -q -m "init"
git -C alice push -q origin HEAD:main

git clone -q origin.git bob 2>/dev/null
git -C bob config user.email "bob@example.edu"
git -C bob config user.name "Bob"

echo '[PASS] 场景 1：两人各自修改同一文件元数据并先后推送'
echo '{"version":1,"owner":"alice"}' > alice/config.json
git -C alice commit -qam "alice: set owner"
git -C alice push -q origin HEAD:main >/dev/null 2>&1

echo '{"version":1,"owner":"bob"}' > bob/config.json
git -C bob commit -qam "bob: set owner"
if git -C bob push origin HEAD:main > "$TMP/push.log" 2>&1; then
  echo "[FAIL] 预期应被拒推"; exit 1
fi
echo "  -> Bob 遭遇拒推："
grep -E "rejected|non-fast-forward" "$TMP/push.log" | head -2 | sed 's/^/     /'

echo '[PASS] 场景 2：查看远程状态 -> 拉取 -> 显式约定解决 -> 重新推送'
git -C bob fetch -q origin
git -C bob merge --no-edit -q origin/main >/dev/null 2>&1 || true
echo '{"version":1,"owner":"team","reviewers":["alice","bob"]}' > bob/config.json
git -C bob commit -qam "w3: resolve ownership via agreed convention"
git -C bob push -q origin HEAD:main
echo "  -> 远程 main 最终内容：$(git -C origin.git show main:config.json)"
echo '[PASS] 并发推送冲突碰撞：亲历协同碰撞，按约定完成汇合'
