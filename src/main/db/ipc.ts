import { ipcMain } from 'electron'
import * as db from './sqlMethods'

ipcMain.handle('sql', (_event, sql: string, type: SqlActionType, params = {}) => {
  return db[type](sql, params)
})
