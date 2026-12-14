const { z } = require('zod');

const origin = z.string().refine((v) => {
  try { return new URL(v).origin === v; } catch { return false; }
}, 'must be an exact origin such as http://localhost:3000');

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  API_PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  MONGODB_URI: z.string().regex(/^mongodb(\+srv)?:\/\/.+/, 'must be a mongodb:// URI'),
  CORS_ORIGINS: z.string()
    .transform((v) => v.split(',').map((s) => s.trim()).filter(Boolean))
    .pipe(z.array(origin).min(1)),
});

function loadConfig(env = process.env) {
  const result = schema.safeParse(env);
  if (!result.success) {
    // Report names and reasons only, never values.
    const issues = result.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`);
    throw new Error(`Invalid configuration. ${issues.join('; ')}`);
  }
  return result.data;
}

module.exports = { loadConfig };
