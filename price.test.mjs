import test from 'node:test';
import assert from 'node:assert/strict';
import { total } from './price.mjs';

test('one item costs its price', () => assert.equal(total(5, 1), 5));
test('three items cost three times the price', () => assert.equal(total(5, 3), 15));
test('twenty items cost ten percent less', () => assert.equal(total(5, 20), 90));
