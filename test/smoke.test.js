'use strict';

const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../server');

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(() => {
  server.close();
});

test('GET /api returns the sample payload', async () => {
  const response = await fetch(`${baseUrl}/api`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { hello: 'world' });
});

test('GET / serves the built app shell', async () => {
  const response = await fetch(`${baseUrl}/`);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<div id="root"><\/div>/);
});

test('unknown client routes fall back to the app shell', async () => {
  const response = await fetch(`${baseUrl}/some/deep/link`);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<div id="root"><\/div>/);
});

test('missing assets 404 instead of getting the app shell', async () => {
  const response = await fetch(`${baseUrl}/assets/missing.js`);
  assert.equal(response.status, 404);
});

test('client routes that only start with api still get the app shell', async () => {
  const response = await fetch(`${baseUrl}/apiary`);
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<div id="root"><\/div>/);
});

test('HEAD on a client route works like GET', async () => {
  const response = await fetch(`${baseUrl}/some/deep/link`, { method: 'HEAD' });
  assert.equal(response.status, 200);
});
