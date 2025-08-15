import express from 'express'
import { status } from '../http/http.status.js'
import { user } from '../user/user.middleware.js'
import { admin } from './admin.middleware.js'
import { userService } from '../user/user.service.js'

const router = express.Router()

router.get('/user/:id', user, admin, async (req, res) => {
  const user = await userService.getById(Number(req.params.id))

  if (!user) {
    return res.status(status.NOT_FOUND).json({
      message: 'User not found!',
    })
  }

  const { id, email, name, birthday, createdAt, updatedAt, role, isActive } =
    user

  return res.status(status.OK).json({
    message: 'Ok!',
    id,
    email,
    name,
    birthday,
    createdAt,
    updatedAt,
    role,
    isActive,
  })
})

router.get('/users', user, admin, async (_req, res) => {
  const users = await userService.getAll()

  return res.status(status.OK).json({
    message: 'Ok!',
    users,
  })
})

router.delete('/ban/:id', user, admin, async (req, res) => {
  const user = await userService.getById(Number(req.params.id))

  if (!user) {
    return res.status(status.NOT_FOUND).json({
      message: 'User not found!',
    })
  }

  await userService.banById(user.id)

  return res.status(status.OK).json({
    message: 'Ok!',
  })
})

export default router
