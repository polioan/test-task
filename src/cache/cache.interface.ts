export interface ICache {
  get: (key: string) => Promise<string | null> | (string | null)
  set: (
    key: string,
    value: string,
    ttl?: number | undefined
  ) => Promise<void> | void
  getJSON: <T>(key: string) => Promise<T | null> | (T | null)
  setJSON: (
    key: string,
    value: unknown,
    ttl?: number | undefined
  ) => Promise<void> | void
  del: (key: string) => Promise<void> | void
}
