import { z } from 'zod'

export const schema = z.object({
  NODE_ENV: z.enum(['development', 'production']),
  DATABASE_URL: z.url(),
  SERVER_CORS_ORIGINS: z.string().transform(v => {
    return v.split(',').filter(Boolean)
  }),
  SERVER_PORT: z.coerce.number().pipe(z.int()),
  MEMORY_URL: z.url(),
  COOKIE_SECRET: z.string(),
  COOKIE_SESSION_KEY: z.string(),
  SESSION_EXPIRATION_SECONDS: z.coerce.number().pipe(z.int()),
  COOKIE_SECURE: z.enum(['on', 'off']),
  COOKIE_SAME_SITE: z.enum(['strict', 'lax', 'none']),
})
