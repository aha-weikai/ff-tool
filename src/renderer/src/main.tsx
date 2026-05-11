import '@renderer/assets/global.scss'
import '@renderer/assets/tailwind.css'

import ReactDOM from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import router from './router'
import { DndProvider } from 'react-dnd'
import { HTML5Backend } from 'react-dnd-html5-backend'
console.log('Hello from renderer')

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  // <React.StrictMode>
  <DndProvider backend={HTML5Backend}>
    <RouterProvider router={router} />
  </DndProvider>
  // </React.StrictMode>
)

initStorageLocation()

/**
 * ## 初始化存储位置信息
 * 将 存储位置信息传递给 主进程
 */
function initStorageLocation() {
  window.api
    .getStorageLocation(localStorage.getItem('storageUrl') || '')
    .then((url) => localStorage.setItem('storageUrl', url))
}
