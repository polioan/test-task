import type { ILogger, Level } from './logger.interface.js'
import { format } from 'date-fns'
import { inspect } from 'node:util'

class LoggerService implements ILogger {
  private log(level: Level, message: string, metadata: any[]) {
    const string = `${level.toUpperCase()} ${format(new Date(), 'yyyy-MM-dd HH:mm:ss')} ${message} ${metadata
      .map(m => {
        return inspect(m)
      })
      .join(' ')}`

    switch (level) {
      case 'info':
        console.info('\x1b[32m', string, '\x1b[0m')
        break
      case 'warn':
        console.warn('\x1b[33m', string, '\x1b[0m')
        break
      case 'error':
        console.error('\x1b[31m', string, '\x1b[0m')
        break
      default:
        break
    }
  }

  public info(message: string, ...metadata: any[]) {
    this.log('info', message, metadata)
  }

  public warn(message: string, ...metadata: any[]) {
    this.log('warn', message, metadata)
  }

  public error(message: string, ...metadata: any[]) {
    this.log('error', message, metadata)
  }
}

export const loggerService = new LoggerService()
