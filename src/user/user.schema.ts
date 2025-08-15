import { z } from 'zod'

export const session = z.object({
  id: z.number(),
})

export type Session = z.infer<typeof session>

export const login = z.object({
  email: z.email().min(3).max(255),
  password: z.string().min(8).max(255),
})

export type Login = z.infer<typeof login>

export const register = login.extend({
  name: z.string().min(3).max(255),
  birthday: z.iso.datetime().transform(birthday => {
    return new Date(birthday)
  }),
})

export type Register = z.infer<typeof register>
