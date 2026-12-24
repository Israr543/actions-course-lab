const test = require('node:test');
const assert = require('node:assert/strict');
const semver = require('semver');

test('the runner uses a supported Node.js version', () => {
  console.log('Runtime', process.version, 'on', process.platform);
  assert.ok(semver.satisfies(process.version, '>=22'));
});

test('reject releases that predate Node.js 22', () => {
  assert.equal(semver.satisfies('20.19.0', '>=22'), false);
});
