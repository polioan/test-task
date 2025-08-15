import type { CookieOptions } from 'express'
import { envService } from '../env/env.service.js'

export const cookieOptions = {
  secure: envService.get('COOKIE_SECURE') === 'on',
  httpOnly: true,
  sameSite: envService.get('COOKIE_SAME_SITE'),
} as const satisfies CookieOptions
