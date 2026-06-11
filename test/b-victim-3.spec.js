'use strict';

const assert = require('assert');

it('uses crypto.randomBytes from the same worker', () => {
  const crypto = require('crypto');
  assert.strictEqual(
    typeof crypto.randomBytes,
    'function',
    `crypto module was mutated: randomBytes is ${typeof crypto.randomBytes}, ` +
      `createHash is ${typeof crypto.createHash}`
  );
});
