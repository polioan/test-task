import { bigserial, timestamp } from 'drizzle-orm/pg-core'

export const ids = {
  id: bigserial('id', {
    mode: 'number',
  })
    .primaryKey()
    .notNull(),
} as const

export interface Ids {
  id: number
}

export const timestamps = {
  createdAt: timestamp('created_at', {
    mode: 'date',
    precision: 3,
    withTimezone: true,
  })
    .notNull()
    .defaultNow(),

  updatedAt: timestamp('updated_at', {
    mode: 'date',
    precision: 3,
    withTimezone: true,
  })
    .notNull()
    .defaultNow()
    .$onUpdate(() => {
      return new Date()
    }),
} as const

export interface Timestamps {
  createdAt: Date
  updatedAt: Date
}

export type Meta = Ids & Timestamps

export type WithoutMeta<T> = Omit<T, keyof Meta>
