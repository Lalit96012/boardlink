export function describeHealth(body) {
  if (body?.status === 'ok') return 'API and database are connected.';
  if (body?.status === 'degraded') return 'API is running, but the database is down.';
  return 'Cannot reach the API. Check that it is running.';
}
