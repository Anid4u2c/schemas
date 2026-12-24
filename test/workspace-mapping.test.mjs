import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import Ajv2020 from 'ajv/dist/2020.js';

const read = path => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const schema = read('../json/workspace-mapping/v1.schema.json');
const validate = new Ajv2020({ strict: true }).compile(schema);
const fixtures = '../examples/workspace-mapping/v1';

for (const [name, count] of [['empty', 0], ['one-repository', 1], ['multiple-repositories', 2]]) {
  test(`accepts ${count} repository mappings`, () => {
    const record = read(`${fixtures}/${name}.json`);
    assert.equal(Object.keys(record.repositories).length, count);
    assert.equal(validate(record), true, JSON.stringify(validate.errors));
  });
}

test('rejects path syntax and reserved Git directory names as checkout keys', () => {
  const record = read(`${fixtures}/empty.json`);
  for (const key of ['.', '..', '.GiT', '../other', 'repos/other', '/etc', 'C:\\other', '%2e%2e']) {
    const repositories = { [key]: { owner: 'example-owner' } };
    assert.equal(validate({ ...record, repositories }), false, key);
  }
});

test('rejects GUID errors and alternate paths that could alias the same checkout', () => {
  const record = read(`${fixtures}/empty.json`);
  assert.equal(validate({ ...record, workspaceId: 'example-workspace' }), false);
  assert.equal(validate({
    ...record,
    repositories: {
      'Example-Application': { owner: 'example-owner' },
      'Example-Portal': { owner: 'example-owner', path: 'repos/Example-Application' },
    },
  }), false);
});
