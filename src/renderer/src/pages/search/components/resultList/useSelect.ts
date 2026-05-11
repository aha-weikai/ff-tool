import { SearchBarContext } from '@renderer/context'
import { data } from '@renderer/mock'
import { useContext, useEffect, useState } from 'react'

export function useSelect() {
  const { query, typing, setTyping, setQuery } = useContext(SearchBarContext)

  // 当搜索条件变化时，设置选中的为第一个，设置搜索列表
  const [list, setList] = useState(data)
  const [currentId, setCurrentId] = useState(0)

  useEffect(() => {
    if (query) {
      setList(data.filter((item) => item.title.includes(query)))
    } else {
      setList([])
    }
    setCurrentId(list[0]?.id || -1)
  }, [query])

  // 监听键盘点击，选择选项
  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [currentId])

  return { currentId, list, typing, setTyping, clickItem }

  /**
   * ## 处理键盘点击事件，上，下，回车确认，esc退出
   * 当输入中文未结束时，不触发键盘事件
   * @param e 键盘点击事件
   */
  function handleKeyDown(e) {
    if (typing.current) return

    // 获取当前选中的元素index
    const oldIndex = list.findIndex((item) => item.id === currentId)
    switch (e.code) {
      case 'ArrowDown': {
        selectItem(oldIndex + 1 > list.length - 1 ? 0 : oldIndex + 1)
        break
      }
      case 'ArrowUp': {
        selectItem(oldIndex - 1 < 0 ? 0 : oldIndex - 1)
        break
      }
      case 'Enter': {
        if (!list[oldIndex]?.content) return
        navigator.clipboard.writeText(list[oldIndex].content)
        hideWindow()
        break
      }
      case 'Escape': {
        hideWindow()
        break
      }
    }
  }

  function hideWindow() {
    setCurrentId(-1)
    setList([])
    setQuery('')
    setTyping(false)
    window.api.hideWindow()
  }

  function clickItem(index: number) {
    selectItem(index)
    hideWindow()
  }

  function selectItem(index: number) {
    if (index < 0) return
    setCurrentId(list[index].id)
    list[index].el!.scrollIntoView({ behavior: 'smooth', block: 'end', inline: 'nearest' })
  }
}
