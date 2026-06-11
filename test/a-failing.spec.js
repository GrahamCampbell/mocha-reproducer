'use strict';

it('fails with an error that references application context', () => {
  const error = new Error('boom');
  error.applicationState = { lib: require('crypto') };
  throw error;
});
