import type { Login, Register, Session } from './user.schema.js'
import { dbService } from '../db/db.service.js'
import { cacheService } from '../cache/cache.service.js'
import { envService } from '../env/env.service.js'
import { users } from './user.model.js'
import { eq } from 'drizzle-orm'
import { HttpError } from '../http/http.error.js'
import argon2 from 'argon2'
import crypto from 'node:crypto'

class UserService {
  public readonly COOKIE_SESSION_KEY = envService.get('COOKIE_SESSION_KEY')

  public readonly SESSION_EXPIRATION_SECONDS = envService.get(
    'SESSION_EXPIRATION_SECONDS'
  )

  private sessionCacheKey(key: string) {
    return `session:${key}`
  }

  private async createUserSession(session: Session) {
    const sessionId = crypto.randomBytes(512).toString('hex').normalize()

    await cacheService.setJSON(
      this.sessionCacheKey(sessionId),
      session,
      this.SESSION_EXPIRATION_SECONDS
    )

    return {
      sessionId,
    } as const
  }

  public sessionExpires() {
    return new Date(Date.now() + this.SESSION_EXPIRATION_SECONDS * 1000)
  }

  public async getUserSession(sessionId: string) {
    const session = await cacheService.getJSON<Session>(
      this.sessionCacheKey(sessionId)
    )

    if (!session) {
      throw new HttpError({
        message: 'Session not found!',
        status: 'UNAUTHORIZED',
      })
    }

    return session
  }

  public async prolongSession(sessionId: string) {
    const key = this.sessionCacheKey(sessionId)

    const session = await cacheService.getJSON<Session>(key)

    if (!session) {
      return
    }

    await cacheService.setJSON(key, session, this.SESSION_EXPIRATION_SECONDS)
  }

  public async killSession(sessionId: string) {
    await cacheService.del(this.sessionCacheKey(sessionId))
  }

  public async login({ email, password }: Login) {
    const user = await dbService.db.query.users.findFirst({
      where: eq(users.email, email),
    })

    const invalidCredentials = new HttpError({
      message: 'Invalid credentials!',
      status: 'BAD_REQUEST',
    })

    if (!user) {
      throw invalidCredentials
    }

    const isValidPassword = await argon2.verify(user.password, password)

    if (!isValidPassword) {
      throw invalidCredentials
    }

    const session = await this.createUserSession({
      id: user.id,
    })

    return session
  }

  public async register({ email, password, name, birthday }: Register) {
    const user = await dbService.db.query.users.findFirst({
      where: eq(users.email, email),
    })

    if (user) {
      throw new HttpError({
        message: 'User already exists!',
        status: 'CONFLICT',
      })
    }

    const hashedPassword = await argon2.hash(password)

    const [newUser] = await dbService.db
      .insert(users)
      .values({
        email,
        password: hashedPassword,
        name,
        birthday,
        isActive: true,
      })
      .returning()

    const session = await this.createUserSession({
      id: newUser!.id,
    })

    return session
  }

  public async getById(id: number) {
    const user = await dbService.db.query.users.findFirst({
      where: eq(users.id, id),
    })

    return user
  }

  public async getAll() {
    const users = await dbService.db.query.users.findMany()

    return users
  }

  public async banById(id: number) {
    const user = await userService.getById(id)

    if (!user) {
      return
    }

    await dbService.db
      .update(users)
      .set({
        isActive: false,
      })
      .where(eq(users.id, user.id))
  }
}

export const userService = new UserService()
