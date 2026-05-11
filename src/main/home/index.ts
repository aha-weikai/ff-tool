import { BrowserWindow } from 'electron'
import { join } from 'path'
import icon from '../../../resources/icon.png?asset'

import { initWindow } from '../utils'
import { registerIpc } from './ipc'

export function createHomeWin() {
  const win = new BrowserWindow({
    center: true,
    // 窗口center
    show: true,
    minHeight: 600,
    minWidth: 800,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      spellcheck: false
    }
  })
  initWindow(win, 'snippet')
  registerIpc(win)
  return win
}
