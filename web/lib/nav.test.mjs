import test from 'node:test';
import assert from 'node:assert';
import { isActive, telHref } from './nav.mjs';

test('isActive matches exact and nested routes only', () => {
  assert.equal(isActive('/', '/'), true);
  assert.equal(isActive('/about', '/'), false);
  assert.equal(isActive('/about/team', '/about'), true);
  assert.equal(isActive('/aboutus', '/about'), false);
});

test('telHref keeps digits and plus only', () => {
  assert.equal(telHref('+61 2 9000 1234'), 'tel:+61290001234');
});
