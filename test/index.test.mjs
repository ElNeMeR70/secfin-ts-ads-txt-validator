import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';

test('secfin-ts-ads-txt-validator', () => {
  assert.equal(mod.parseAdsTxt('google.com, pub-6374003238265902, DIRECT, f08c47fec0942fa0').validCount, 1);
});
