import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { loggerService } from './logger/logger.service.js'
import { envService } from './env/env.service.js'
import userController from './user/user.controller.js'
import adminController from './admin/admin.controller.js'
import { errorHandler } from './middlewares/error-handler.js'

try {
  const app = express()

  app.use(
    cors({
      origin: envService.get('SERVER_CORS_ORIGINS'),
      credentials: true,
    })
  )

  app.use(express.json({}))

  app.use(cookieParser(envService.get('COOKIE_SECRET')))

  app.disable('x-powered-by')

  app.use('/user', userController)
  app.use('/admin', adminController)

  app.use(errorHandler)

  const port = envService.get('SERVER_PORT')

  await new Promise<void>(resolve => {
    app.listen(port, () => {
      resolve()
    })
  })

  const apiUrl = `http://127.0.0.1:${port}/`

  loggerService.info(`Server started at ${apiUrl}`)
} catch (error) {
  loggerService.error('Start server failed', error)
  process.exit(1)
}
