import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isOpen } from '../src/hours.js';

test('open at 07:30 on a Monday morning', () => {
  assert.equal(isOpen(new Date('2026-11-16T06:30:00Z')), true);
});

test('closed at 19:30 on a Monday evening', () => {
  assert.equal(isOpen(new Date('2026-11-16T18:30:00Z')), false);
});
