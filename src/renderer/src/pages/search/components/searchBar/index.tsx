import { Search } from '@icon-park/react'
import { SearchBarContext } from '@renderer/context'
import { Input } from 'antd'
import { useContext } from 'react'
import './style.css'
export default function SearchBar() {
  const { query, setQuery, setTyping } = useContext(SearchBarContext)

  function handleChange(e) {
    setQuery(e.target.value)
  }

  return (
    <div className="drag pl-6 p-4 bg-slate-100">
      <div className="no-drag flex items-center">
        <Search theme="outline" size="20" fill="#8D8D8D" className="pr-1 " />
        <Input
          className="border-0 flex-1 active:border-none focus-within:shadow-none font-medium text-[#1F1F1F] text-base "
          placeholder="开始键入..."
          value={query}
          onChange={(e) => handleChange(e)}
          autoFocus
          onCompositionStart={() => setTyping(true)}
          onCompositionEnd={() => setTyping(false)}
        />
      </div>
    </div>
  )
}
