import type { Request, Response, NextFunction } from 'express'
import { status } from '../http/http.status.js'

export async function admin(req: Request, res: Response, next: NextFunction) {
  if (req.user.role !== 'admin') {
    return res.status(status.FORBIDDEN).json({
      message: 'Forbidden!',
    })
  }

  return next()
}
