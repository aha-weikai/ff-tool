import { useEffect } from 'react'

export const useSetIgnoreMouseEvents = (mainRef) => {
  useEffect(() => {
    // mainRef 总在 body 之后执行，所以可以保证事件穿透的准确性
    mainRef.current!.addEventListener('mouseover', () => {
      window.api.setIgnoreMouseEvents(false)
    })

    // mouseover 中 e.target 是来到的元素
    document.body.addEventListener('mouseover', (e) => {
      if (e.target === document.body) {
        window.api.setIgnoreMouseEvents(true)
      }
    })
  }, [])
}
