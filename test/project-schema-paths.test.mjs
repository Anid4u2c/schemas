import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('project configuration retains the legacy path and adds the Foundation path', async () => {
  const schema = JSON.parse(await readFile(new URL('../json/project.schema.json', import.meta.url), 'utf8'));
  assert.deepEqual(schema.properties.configuration.properties.pwa.enum,
    ['config/pwa.json', '.pwa-foundation/app.json']);
  assert.equal(schema.properties.configuration.additionalProperties, false);
});
