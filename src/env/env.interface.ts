import type { z } from 'zod'
import type { schema } from './env.schema.js'

export type Parsed = z.Infer<typeof schema>

export type Output<T extends keyof Parsed> = Parsed[T]

export interface IEnv {
  get: <T extends keyof Parsed>(key: T) => Output<T>
}
