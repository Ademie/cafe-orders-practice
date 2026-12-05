import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createOrder, getOrder, OrderError } from '../src/orders.js';

const NOON = new Date('2026-11-16T12:00:00Z');

test('an order can be read back by its id', () => {
  const order = createOrder([{ id: 'latte', quantity: 1 }], NOON);
  assert.equal(getOrder(order.id).items[0].name, 'Latte');
  assert.equal(order.status, 'received');
});

test('the total is exact to the penny', () => {
  const order = createOrder([{ id: 'flat-white', quantity: 3 }], NOON);
  assert.equal(order.total, 11.4);
});

test('a mixed order adds up', () => {
  const order = createOrder([
    { id: 'latte', quantity: 2 },
    { id: 'muffin', quantity: 1 },
  ], NOON);
  assert.equal(order.total, 12.25);
});

test('unknown items and bad quantities are rejected', () => {
  assert.throws(() => createOrder([{ id: 'tea', quantity: 1 }], NOON), OrderError);
  assert.throws(() => createOrder([{ id: 'latte', quantity: 0 }], NOON), OrderError);
  assert.throws(() => createOrder([{ id: 'latte', quantity: 11 }], NOON), OrderError);
  assert.throws(() => createOrder([], NOON), OrderError);
});
