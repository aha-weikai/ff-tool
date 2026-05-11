import { ElectronAPI } from '@electron-toolkit/preload'

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      hideWindow: () => void
      setIgnoreMouseEvents: (bool: boolean) => void
      getStorageLocation: (url: string) => Promise<string>
    }
  }
}
