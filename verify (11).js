'use strict';
const { spawnSync } = require('child_process');
const path = require('path');
const { validate } = require('./fixed/validate');
const { process: fixedProcess } = require('./fixed/pipeline');

const broken = spawnSync(process.execPath, [path.join(__dirname, 'broken', 'processor.js')], { encoding: 'utf8' });
const crashed = broken.status !== 0 && /TypeError/.test(broken.stderr);
console.log('[broken] exit=%s  %s', broken.status, (broken.stderr || '').split('\n').find(l => l.includes('TypeError')) || '');

// 契约校验能提前拦截旧结构
const badErrors = validate({ user: { id: 42 }, ts: 1700000000000, score: 88 });
console.log('[contract] 旧结构被拦截:', badErrors.length, '处错误');

console.log('[fixed]', fixedProcess());
const ok = badErrors.length >= 3 && crashed;
if (!ok) { console.error('[FAIL]'); process.exit(1); }
console.log('\n[PASS] Schema 契约断裂惨剧：以严格 JSON Schema 契约排除静默集成故障');
