import { status } from './http.status.js'

export interface HttpErrorOptions {
  message: string
  cause?: unknown
  status: keyof typeof status
}

export class HttpError extends Error {
  public readonly status: number

  constructor(options: HttpErrorOptions) {
    super(options.message)

    if (typeof options.cause !== 'undefined') {
      this.cause = options.cause
    }

    this.status = status[options.status]

    this.name = 'HttpError'
  }
}
