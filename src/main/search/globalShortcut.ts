import { BrowserWindow, globalShortcut, screen } from 'electron'
import { designedSize } from '.'
import { getWindowRect, getWindowXCenter } from '../utils'

export function registerGlobalShortcut(win: BrowserWindow) {
  // 注册一个'Alt+Space' 快捷键监听器
  const ret = globalShortcut.register("Alt+'", () => {
    if (win.isVisible()) {
      win.hide()
    } else {
      // 获取光标所在的显示器
      const { scaleFactor, workArea } = screen.getDisplayNearestPoint(screen.getCursorScreenPoint())

      const windowRect = getWindowRect(designedSize, scaleFactor)
      const originX = getWindowXCenter(windowRect.width, workArea.x, workArea.width, scaleFactor)
      win.setPosition(originX, workArea.y + 200)
      // 必须写在一起，不然会导致窗口大小设置不及时
      win.setSize(designedSize.width, designedSize.height)
      win.show()
      win.setIgnoreMouseEvents(true, { forward: true })
    }
  })

  if (!ret) {
    console.log('registration failed')
  }
}

export function addEventListener(win: BrowserWindow) {
  // 监听resized事件
  win.on('resized', () => {})
}
