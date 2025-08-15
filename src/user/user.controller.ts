import express from 'express'
import { status } from '../http/http.status.js'
import { login, register } from './user.schema.js'
import { userService } from './user.service.js'
import { cookieOptions } from '../cookie/cookie.options.js'
import { user, banned } from './user.middleware.js'

const router = express.Router()

router.post('/login', async (req, res) => {
  const schema = login.parse(req.body)

  const session = await userService.login(schema)

  res.cookie(userService.COOKIE_SESSION_KEY, session.sessionId, {
    ...cookieOptions,
    expires: userService.sessionExpires(),
  })

  return res.status(status.OK).json({
    message: 'Ok!',
  })
})

router.post('/register', async (req, res) => {
  const schema = register.parse(req.body)

  const session = await userService.register(schema)

  res.cookie(userService.COOKIE_SESSION_KEY, session.sessionId, {
    ...cookieOptions,
    expires: userService.sessionExpires(),
  })

  return res.status(status.CREATED).json({
    message: 'Ok!',
  })
})

router.get('/me', user, banned, async (req, res) => {
  const { id, email, name, birthday, createdAt, updatedAt, role } = req.user

  return res.status(status.OK).json({
    message: 'Ok!',
    id,
    email,
    name,
    birthday,
    createdAt,
    updatedAt,
    role,
  })
})

router.delete('/ban', user, banned, async (req, res) => {
  await userService.banById(req.user.id)

  const sessionId = String(req.cookies[userService.COOKIE_SESSION_KEY])

  await userService.killSession(sessionId)

  res.clearCookie(userService.COOKIE_SESSION_KEY)

  return res.status(status.OK).json({
    message: 'Ok!',
  })
})

export default router
