import pg from 'pg'
import { drizzle } from 'drizzle-orm/node-postgres'
import * as model from './db.model.js'
import { envService } from '../env/env.service.js'

class DbService {
  public readonly client: pg.Client
  public readonly db: ReturnType<typeof drizzle<typeof model, pg.Client>>

  constructor() {
    this.client = new pg.Client({
      connectionString: envService.get('DATABASE_URL'),
    })

    this.db = drizzle(this.client, {
      schema: model,
    })
  }

  public async init() {
    await this.client.connect()
  }

  public async destroy() {
    await this.client.end()
  }
}

export const dbService = new DbService()

await dbService.init()
