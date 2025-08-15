import {
  pgTable,
  pgEnum,
  timestamp,
  varchar,
  boolean,
} from 'drizzle-orm/pg-core'
import type { InferSelectModel } from 'drizzle-orm'
import { ids, timestamps } from '../db/db.helpers.js'

export const role = pgEnum('role', ['user', 'admin'])

export type Role = (typeof role)['enumValues'][number]

export const users = pgTable('users', {
  ...ids,

  name: varchar('name', {
    length: 255,
  }).notNull(),

  birthday: timestamp('birthday', {
    mode: 'date',
    precision: 3,
    withTimezone: true,
  }).notNull(),

  email: varchar('email', {
    length: 255,
  })
    .notNull()
    .unique(),

  password: varchar('password', {
    length: 255,
  }).notNull(),

  role: role('role').notNull().default('user'),

  isActive: boolean('is_active').notNull(),

  ...timestamps,
})

export type User = InferSelectModel<typeof users>
