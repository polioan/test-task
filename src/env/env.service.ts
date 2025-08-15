import type { IEnv, Output, Parsed } from './env.interface.js'
import { schema } from './env.schema.js'
import { config } from 'dotenv-safe'

class EnvService implements IEnv {
  private readonly values: Map<string, unknown>

  constructor() {
    const { error, parsed } = config({})

    if (error) {
      throw new Error('Error reading .env file.', {
        cause: error,
      })
    }

    if (!parsed) {
      throw new Error('Empty or broken .env file.')
    }

    this.values = new Map(
      Object.entries(
        schema.parse({
          ...process.env,
          ...parsed,
        })
      )
    )
  }

  public get<T extends keyof Parsed>(key: T): Output<T> {
    // @ts-expect-error
    return this.values.get(key)
  }
}

export const envService = new EnvService()
