import type { Request, Response, NextFunction } from 'express'
import type { User } from './user.model.js'
import { status } from '../http/http.status.js'
import { HttpError } from '../http/http.error.js'
import { userService } from './user.service.js'
import { cookieOptions } from '../cookie/cookie.options.js'

declare global {
  namespace Express {
    interface Request {
      user: User
    }
  }
}

export async function user(req: Request, res: Response, next: NextFunction) {
  try {
    const sessionId = String(req.cookies[userService.COOKIE_SESSION_KEY])

    const session = await userService.getUserSession(sessionId)

    const user = await userService.getById(session.id)

    if (!user) {
      return res.status(status.UNAUTHORIZED).json({
        message: 'User is not authorized!',
      })
    }

    await userService.prolongSession(sessionId)

    res.cookie(userService.COOKIE_SESSION_KEY, sessionId, {
      ...cookieOptions,
      expires: userService.sessionExpires(),
    })

    req.user = user

    return next()
  } catch (error) {
    if (error instanceof HttpError) {
      return res.status(error.status).json({
        message: error.message,
      })
    }

    throw error
  }
}

export function banned(req: Request, res: Response, next: NextFunction) {
  if (req.user.isActive) {
    return next()
  }

  return res.status(status.FORBIDDEN).json({
    message: 'User is banned!',
  })
}
