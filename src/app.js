import { createServer } from 'node:http';
import { MENU } from './menu.js';
import { createOrder, getOrder, OrderError } from './orders.js';

function send(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(body));
}

async function readJson(req) {
  let raw = '';
  for await (const chunk of req) raw += chunk;
  return raw ? JSON.parse(raw) : {};
}

export function buildApp({ now = () => new Date() } = {}) {
  return createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      if (req.method === 'GET' && url.pathname === '/health') {
        return send(res, 200, { status: 'ok' });
      }
      if (req.method === 'GET' && url.pathname === '/menu') {
        return send(res, 200, MENU);
      }
      if (req.method === 'POST' && url.pathname === '/orders') {
        const body = await readJson(req);
        return send(res, 201, createOrder(body.items, now()));
      }
      const match = url.pathname.match(/^\/orders\/([\w-]+)$/);
      if (req.method === 'GET' && match) {
        const order = getOrder(match[1]);
        return order ? send(res, 200, order) : send(res, 404, { error: 'Order not found' });
      }
      return send(res, 404, { error: 'Not found' });
    } catch (err) {
      if (err instanceof OrderError) return send(res, 400, { error: err.message });
      if (err instanceof SyntaxError) return send(res, 400, { error: 'Body must be JSON' });
      console.error(err);
      return send(res, 500, { error: 'Something went wrong' });
    }
  });
}
