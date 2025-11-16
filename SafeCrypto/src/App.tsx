import { RouterProvider } from 'react-router-dom'
import router from './app/router.tsx'

const App: React.FC = () => {

  return <RouterProvider router={router} />
}

export default App
