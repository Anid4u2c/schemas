import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import Ajv2020 from 'ajv/dist/2020.js';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const ajv = new Ajv2020({ allErrors: true, strict: true, validateFormats: false });
ajv.addSchema(read('../json/protected-area-policy/v1.schema.json'));
const validate = ajv.compile(read('../json/pwa.schema.json'));
const base = { schemaVersion: 1, current: '1.0.0', major: 1, minor: 0, patch: 0, status: 'adopted', readme: { type: 'custom' } };
const area = (id, access) => ({ id, access });
test('accepts existing PWA records and optional access intent', () => {
  assert.equal(validate(base), true, JSON.stringify(validate.errors));
  assert.equal(validate({ ...base, desiredAccess: { enabled: true, areas: [area('configuration', 'administrators'), area('workspace', 'approved-users')] } }), true, JSON.stringify(validate.errors));
});
test('rejects unsafe configuration access and malformed policy shapes', () => {
  for (const desiredAccess of [
    { enabled: false, areas: [area('configuration', 'public')] },
    { enabled: true, areas: [area('workspace', 'everyone')] },
    { enabled: true, areas: [area('../private', 'administrators')] },
    { enabled: true, areas: [], credential: 'secret' },
    { enabled: true, areas: [area('workspace', 'public'), area('workspace', 'public')] },
  ]) assert.equal(validate({ ...base, desiredAccess }), false);
});
