import type { ICache } from './cache.interface.js'
import { envService } from '../env/env.service.js'
import { Redis } from 'ioredis'

class CacheService implements ICache {
  private readonly memory: Redis

  constructor() {
    this.memory = new Redis(envService.get('MEMORY_URL'), {
      lazyConnect: false,
    })

    this.memory.on('error', error => {
      throw new Error('Redis memory connection error.', {
        cause: error,
      })
    })
  }

  private cacheKey(key: string) {
    return `cache:${key}`
  }

  public async get(key: string) {
    const result = await this.memory.get(this.cacheKey(key))
    return result
  }

  public async set(key: string, value: string, ttl?: number | undefined) {
    if (typeof ttl === 'number') {
      await this.memory.set(this.cacheKey(key), value, 'PX', ttl)
    } else {
      await this.memory.set(this.cacheKey(key), value)
    }
  }

  public async del(key: string) {
    await this.memory.del(this.cacheKey(key))
  }

  public async getJSON<T>(key: string) {
    const result = await this.get(key)
    if (result == null) {
      return null
    }
    return JSON.parse(result) as T
  }

  public async setJSON(key: string, value: unknown, ttl?: number | undefined) {
    await this.set(key, JSON.stringify(value), ttl)
  }
}

export const cacheService = new CacheService()
