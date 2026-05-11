import { BrowserWindow, ipcMain } from 'electron'

export function registerIpc(win: BrowserWindow) {
  ipcMain.on('hideWindow', () => {
    win!.hide()
  })

  ipcMain.on('setIgnoreMouseEvents', (_event, bool: boolean) => {
    win.setIgnoreMouseEvents(bool, { forward: true })
  })
}
