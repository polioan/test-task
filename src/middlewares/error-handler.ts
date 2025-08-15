import type { Request, Response, NextFunction } from 'express'
import { HttpError } from '../http/http.error.js'
import { ZodError } from 'zod'
import { status } from '../http/http.status.js'
import { loggerService } from '../logger/logger.service.js'

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (error instanceof HttpError) {
    return res.status(error.status).json({
      message: error.message,
    })
  }

  if (error instanceof ZodError) {
    return res.status(status.BAD_REQUEST).json({
      message: 'Validation error!',
      issues: error.issues,
    })
  }

  loggerService.error('Internal server error!', error)

  return res.status(status.INTERNAL_SERVER_ERROR).json({
    message: 'Internal server error!',
  })
}
