import { app, BrowserWindow, ipcMain } from 'electron'
import { access } from 'node:fs'

export let storageLocation = ''

export function registerIpc(win: BrowserWindow) {
  ipcMain.handleOnce('getStorageLocation', (_event, url: string) => {
    access(url, (err) => {
      if (err) url = app.getPath('home')
    })
    storageLocation = url

    ipcMain.handle('getStorageLocation', () => storageLocation)

    return storageLocation
  })
}
