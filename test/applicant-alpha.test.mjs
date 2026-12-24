import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import Ajv2020 from 'ajv/dist/2020.js';
const read = name => JSON.parse(readFileSync(new URL(`../json/applicant-alpha/${name}-v1.schema.json`, import.meta.url), 'utf8'));
const ajv = new Ajv2020({ strict: true });
const account = ajv.compile(read('account'));
const identity = ajv.compile(read('opportunity-identity'));
test('account accepts shared metadata and rejects private fields', () => {
  assert.equal(account({ schemaVersion: 1, displayName: 'Example', normalizedName: 'example' }), true);
  assert.equal(account({ schemaVersion: 1, displayName: 'Example', normalizedName: 'example', email: 'private@example.invalid' }), false);
  assert.equal(account({ schemaVersion: 1, displayName: ' ', normalizedName: 'example' }), false);
});
test('identity preserves opaque IDs and rejects invalid paths', () => {
  const record = { schemaVersion: 1, ownerUid: 'owner-test', opportunityId: 'legacy-random-id', accountId: 'opaque-account-id' };
  assert.equal(identity(record), true);
  assert.equal(identity({ ...record, opportunityId: 'other/id' }), false);
  assert.equal(identity({ ...record, accountId: '' }), false);
});
