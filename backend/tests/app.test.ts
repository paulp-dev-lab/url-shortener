import { once } from 'node:events';
import { createServer } from 'node:http';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';

describe('Backend HTTP endpoints', () => {
  const host = '127.0.0.1';
  const server = createServer(createApp());
  let baseUrl: string;

  beforeAll(async () => {
    const listening = once(server, 'listening');
    server.listen(0, host);
    await listening;

    const address = server.address();
    if (address === null || typeof address === 'string') {
      throw new Error('Expected a TCP address for the test server');
    }

    baseUrl = `http://${host}:${address.port}`;
  });

  afterAll(async () => {
    if (!server.listening) {
      return;
    }

    await new Promise<void>((resolve, reject) => {
      server.close((error) => {
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      });
    });
  });

  it('returns the health status as JSON', async () => {
    const response = await fetch(`${baseUrl}/health`, { signal: AbortSignal.timeout(2000) });
    const body: unknown = await response.json();

    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toMatch(/^application\/json(?:\s*;|$)/i);
    expect(body).toEqual({ status: 'ok' });
  });

  it('returns 404 for an unknown route', async () => {
    const response = await fetch(`${baseUrl}/unknown`, { signal: AbortSignal.timeout(2000) });
    await response.text();

    expect(response.status).toBe(404);
  });
});
