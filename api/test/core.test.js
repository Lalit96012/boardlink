const request = require('supertest');
const mongoose = require('mongoose');
const { loadConfig } = require('../src/config');
const { createApp } = require('../src/app');
const { connectDb, isDbReady } = require('../src/db');

const env = { MONGODB_URI: 'mongodb://localhost/x', CORS_ORIGINS: 'http://localhost:3000' };
const app = (ready = true) => createApp({ corsOrigins: [env.CORS_ORIGINS], isDbReady: () => ready });

describe('config', () => {
  test('applies defaults', () => {
    expect(loadConfig(env)).toMatchObject({ API_PORT: 4000, CORS_ORIGINS: [env.CORS_ORIGINS] });
  });
  test.each([
    { MONGODB_URI: undefined }, { MONGODB_URI: 'http://x' }, { CORS_ORIGINS: '*' },
    { CORS_ORIGINS: '' }, { API_PORT: '70000' },
  ])('rejects %p', (bad) => {
    expect(() => loadConfig({ ...env, ...bad })).toThrow('Invalid configuration');
  });
});

describe('app', () => {
  test('health reflects database state', async () => {
    await request(app()).get('/health').expect(200);
    await request(app(false)).get('/health').expect(503);
  });
  test('CORS allows only listed origins', async () => {
    const ok = await request(app()).get('/health').set('Origin', env.CORS_ORIGINS);
    expect(ok.headers['access-control-allow-origin']).toBe(env.CORS_ORIGINS);
    const no = await request(app()).get('/health').set('Origin', 'http://evil.test');
    expect(no.headers['access-control-allow-origin']).toBeUndefined();
  });
  test('security headers, 404 and bad JSON', async () => {
    const res = await request(app()).get('/nope').expect(404);
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-powered-by']).toBeUndefined();
    await request(app()).post('/x').set('Content-Type', 'application/json').send('{').expect(400);
  });
});

test('db connects with a timeout and reports readiness', async () => {
  const spy = jest.spyOn(mongoose, 'connect').mockResolvedValue();
  await connectDb(env.MONGODB_URI);
  expect(spy).toHaveBeenCalledWith(env.MONGODB_URI, { serverSelectionTimeoutMS: 5000 });
  expect(isDbReady()).toBe(false);
});
