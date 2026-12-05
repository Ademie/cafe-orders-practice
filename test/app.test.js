import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { buildApp } from '../src/app.js';

let server;
let base;

before(async () => {
  server = buildApp({ now: () => new Date('2026-11-16T12:00:00Z') });
  await new Promise((resolve) => server.listen(0, resolve));
  base = `http://localhost:${server.address().port}`;
});

after(() => server.close());

test('GET /health says ok', async () => {
  const res = await fetch(`${base}/health`);
  assert.equal(res.status, 200);
  assert.equal((await res.json()).status, 'ok');
});

test('GET /menu lists five items', async () => {
  const res = await fetch(`${base}/menu`);
  assert.equal((await res.json()).length, 5);
});

test('POST /orders creates an order and GET returns it', async () => {
  const res = await fetch(`${base}/orders`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ items: [{ id: 'americano', quantity: 2 }] }),
  });
  assert.equal(res.status, 201);
  const order = await res.json();
  const again = await fetch(`${base}/orders/${order.id}`);
  assert.equal((await again.json()).id, order.id);
});

test('a bad order gets a 400', async () => {
  const res = await fetch(`${base}/orders`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ items: [{ id: 'latte', quantity: 0 }] }),
  });
  assert.equal(res.status, 400);
});
