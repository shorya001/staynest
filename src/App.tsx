import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Building from './pages/Building'
import Dashboard from './pages/Dashboard'
import AppLayout from './ui/AppLayout'
import { DarkModeContextProvider } from './context/darkModeContext'

const Router = createBrowserRouter(
  [
     {
      element: <AppLayout />,
      children: [
        {
          path:'/',
          element: <Dashboard />
        },
        {
          path:'/building',
          element: <Building />
        }
      ]
    }
  ]
)

function App() {

  return (
   <>
   <DarkModeContextProvider>
   <RouterProvider router={Router} />
   </DarkModeContextProvider>

   </>
  )
}

export default App
