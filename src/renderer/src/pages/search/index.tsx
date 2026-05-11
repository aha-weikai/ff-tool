import { SearchBarContext } from '@renderer/context'
import { useSetIgnoreMouseEvents } from '@renderer/hooks/useSetIgnoreMouseEvents'
import SearchBar from '@renderer/pages/search/components/searchBar'
import { useRef, useState } from 'react'
import ResultList from './components/resultList'

function Search(): JSX.Element {
  const [query, setQuery] = useState('')
  const typing = useRef(false)
  const setTyping = (bool: boolean) => (typing.current = bool)
  const value = { query, setQuery, typing, setTyping }

  const mainRef = useRef<HTMLDivElement>(null)

  useSetIgnoreMouseEvents(mainRef)

  return (
    <div
      className="box  rounded-lg max-h-screen overflow-y-hidden _search-wrapper  p-1 bg-slate-400"
      ref={mainRef}
    >
      <SearchBarContext.Provider value={value}>
        <SearchBar></SearchBar>
        <ResultList></ResultList>
      </SearchBarContext.Provider>
    </div>
  )
}

export default Search
