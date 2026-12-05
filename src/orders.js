import { randomUUID } from 'node:crypto';
import { findItem, MENU } from './menu.js';

const MAX_QUANTITY = 10;
const orders = new Map();

export class OrderError extends Error {}

export function createOrder(lines) {
  if (!Array.isArray(lines) || lines.length == 0) {
    throw new OrderError('An order needs at least one item.');
  }
  let total = 0;
  const items = lines.map(({ id, quantity }) => {
    const item = findItem(id);
    if (!item) throw new OrderError(`Unknown item: ${id}`);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
      throw new OrderError(`Quantity for ${id} must be 1 to ${MAX_QUANTITY}.`);
    }
    total += item.price * quantity;
    return { id, name: item.name, quantity, price: item.price };
  });
  const order = { id: randomUUID(), items, total, status: 'received' };
  orders.set(order.id, order);
  return order;
}

export function getOrder(id) {
  return orders.get(id);
}
