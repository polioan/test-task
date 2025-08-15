import { dbService } from './db.service.js'
import { migrate } from 'drizzle-orm/node-postgres/migrator'
import path from 'node:path'

await migrate(dbService.db, {
  migrationsFolder: path.join(import.meta.dirname, 'migrations'),
})

await dbService.destroy()
