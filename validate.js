'use strict';
// 轻量 JSON Schema 契约校验器（覆盖本实验所需的关键字，零外部依赖）
const contract = require('./contract.json');

function validate(data, schema = contract, path = '$') {
  const errors = [];
  if (schema.type === 'object') {
    if (typeof data !== 'object' || data === null || Array.isArray(data)) {
      return [`${path}: 期望 object`];
    }
    for (const key of schema.required || []) {
      if (!(key in data)) errors.push(`${path}.${key}: 缺失必填字段`);
    }
    for (const [k, v] of Object.entries(data)) {
      if (schema.additionalProperties === false && !(k in (schema.properties || {}))) {
        errors.push(`${path}.${k}: 存在未声明字段`);
      } else if (schema.properties && schema.properties[k]) {
        errors.push(...validate(v, schema.properties[k], `${path}.${k}`));
      }
    }
  } else if (schema.type === 'integer') {
    if (!Number.isInteger(data)) errors.push(`${path}: 期望 integer`);
  } else if (schema.type === 'number') {
    if (typeof data !== 'number' || !Number.isFinite(data)) errors.push(`${path}: 期望 number`);
  }
  if (typeof data === 'number') {
    if (schema.minimum !== undefined && data < schema.minimum) errors.push(`${path}: 小于最小值 ${schema.minimum}`);
    if (schema.maximum !== undefined && data > schema.maximum) errors.push(`${path}: 大于最大值 ${schema.maximum}`);
  }
  return errors;
}
module.exports = { validate };
