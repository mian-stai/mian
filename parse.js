// 故障场景：主干上直接堆叠多套未经验证的实现，且无统一基准输入。
// 这里把所有方案塞进同一文件，靠「看起来差不多」拍脑袋选，缺乏客观取舍依据。
function parseA(text) { return text.split(',').map(s => s.trim()); }
function parseB(text) { return text.match(/[^,]+/g) || []; }
function parseC(text) { return text.replace(/\s/g, '').split(','); } // 静默丢失词内空格
module.exports = { parseA, parseB, parseC };
