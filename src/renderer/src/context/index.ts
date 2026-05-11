import { createContext } from 'react'
interface Injected {
  query: string
  setQuery: (v: string) => void
  typing: React.MutableRefObject<boolean>
  setTyping: (v: boolean) => void
}

export const SearchBarContext = createContext<Injected>({} as Injected)
