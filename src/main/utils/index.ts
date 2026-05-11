import { is } from '@electron-toolkit/utils'
import Big from 'big.js'
import { BrowserWindow, shell } from 'electron'
import { join } from 'path'
import url from 'node:url'

interface Rect {
  width: number
  height: number
}

/**
 * ## 获取处理后的 BrowserWindow 使用的尺寸
 */
export function getWindowRect(rawSize: Rect, scaleFactor: number): Rect {
  const width = +Big(rawSize.width).div(scaleFactor).toFixed(0)
  // 获取正确比例的宽高
  return {
    width: width % 2 != 0 ? width + 1 : width,
    height: +Big(rawSize.height).div(scaleFactor).toFixed(0)
  }
}

/**
 * ## 获取 使窗口居中的 x
 * @param width 窗口宽度
 * @param screenX 屏幕x
 * @param screenWidth 屏幕宽度
 * @param scaleFactor
 */
export function getWindowXCenter(
  width: number,
  screenX: number,
  screenWidth: number,
  scaleFactor: number
): number {
  if (width % 2 != 0) width += 1
  return screenX + screenWidth / 2 - +Big(width).times(scaleFactor).div(2).toFixed(0)
}

/**
 * ## 配置 窗口加载页面的文件路径，网页功能设置
 * @description 控制台打开，禁止打开外部链接
 * @param hash 加载路径中的 hash 值
 */
export function initWindow(win: BrowserWindow, hash: string) {
  // win.webContents.openDevTools()
  win.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })
  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    win.loadURL(process.env['ELECTRON_RENDERER_URL'] + (hash ? `/#/${hash}` : ''))
  } else {
    win.loadURL(
      url.format({
        //编译后的文件
        pathname: join(__dirname, '../renderer/index.html'),
        //协议
        protocol: 'file',
        //protocol 后面需要两个/
        slashes: true,
        //hash 的值
        hash
      })
    )
  }
}
