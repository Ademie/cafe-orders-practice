import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createOrder, getOrder, OrderError } from '../src/orders.js';

test('an order can be read back by its id', () => {
  const order = createOrder([{ id: 'latte', quantity: 1 }]);
  assert.equal(getOrder(order.id).items[0].name, 'Latte');
  assert.equal(order.status, 'received');
});

test('the total is exact to the penny', () => {
  const order = createOrder([{ id: 'flat-white', quantity: 3 }]);
  assert.equal(order.total, 11.4);
});

test('a mixed order adds up', () => {
  const order = createOrder([
    { id: 'latte', quantity: 2 },
    { id: 'muffin', quantity: 1 },
  ]);
  assert.equal(order.total, 12.25);
});

test('unknown items and bad quantities are rejected', () => {
  assert.throws(() => createOrder([{ id: 'tea', quantity: 1 }]), OrderError);
  assert.throws(() => createOrder([{ id: 'latte', quantity: 0 }]), OrderError);
  assert.throws(() => createOrder([{ id: 'latte', quantity: 11 }]), OrderError);
  assert.throws(() => createOrder([]), OrderError);
});
