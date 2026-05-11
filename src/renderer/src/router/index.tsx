import { Router } from '@remix-run/router'
import Snippet from '@renderer/pages/snippet'
import Search from '@renderer/pages/search'
import { createHashRouter } from 'react-router-dom'

const router: Router = createHashRouter([
  {
    path: '/',
    element: <Search />
  },
  {
    path: 'snippet',
    element: <Snippet />
  }
])

export default router
