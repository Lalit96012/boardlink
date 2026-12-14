import test from 'node:test';
import assert from 'node:assert';
import { describeHealth } from './health.mjs';

test('describes each state', () => {
  assert.match(describeHealth({ status: 'ok' }), /connected/);
  assert.match(describeHealth({ status: 'degraded' }), /database is down/);
  assert.match(describeHealth(null), /Cannot reach/);
});
