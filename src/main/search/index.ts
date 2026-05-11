import { BrowserWindow } from 'electron'
import { join } from 'path'
import icon from '../../../resources/icon.png?asset'
import { initWindow } from '../utils'
import { addEventListener, registerGlobalShortcut } from './globalShortcut'
import { registerIpc } from './ipc'

interface WindowRect {
  x?: number
  y?: number
  width: number
  height: number
}
/**
 * ## 设计尺寸
 */
export const designedSize = {
  width: 680,
  height: 350
}

export function createSearchWin({ width, height }: WindowRect = designedSize) {
  const win = new BrowserWindow({
    width,
    height,
    // center: true,
    // 窗口center
    show: false,
    // 设置透明，需要同时设置frame 和 transparent
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    autoHideMenuBar: true,
    ...(process.platform === 'linux' ? { icon } : {}),
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      spellcheck: false
    },
    resizable: false,
    fullscreenable: false
  })
  setupWin(win)
  return win
}

function setupWin(win: BrowserWindow) {
  initWindow(win, '')

  addEventListener(win)
  registerIpc(win)
  registerGlobalShortcut(win)
}
