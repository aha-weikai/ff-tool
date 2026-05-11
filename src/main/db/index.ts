import Database, * as BetterSqlite3 from 'better-sqlite3'
import { app } from 'electron'
import { resolve } from 'path'
import './ipc'

export const db = (): BetterSqlite3.Database => {
  const dir = resolve(app.getPath('home'), 'Desktop')
  const db = new Database(dir + '/kk.db', {})
  return db
}
