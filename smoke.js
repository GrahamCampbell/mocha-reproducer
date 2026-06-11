'use strict';

const { SerializableEvent } = require('mocha/lib/nodejs/serializer');
const crypto = require('crypto');

const err = new Error('boom');
err.applicationState = { lib: crypto };

try {
  SerializableEvent.create('fail', { title: 'x' }, err).serialize();
  console.log('serialize() did not throw');
} catch (e) {
  console.log(`serialize() threw: ${e}`);
}

console.log(`typeof crypto.randomBytes: ${typeof crypto.randomBytes}`);
console.log(`typeof crypto.createHash: ${typeof crypto.createHash}`);
