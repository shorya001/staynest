import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Building from './pages/Building'
import Dashboard from './pages/Dashboard'
import AppLayout from './components/layout/AppLayout'
import { DarkModeContextProvider } from './context/DarkModeContext'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AppToaster from './components/shared/AppToaster'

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
  
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 10 * 1000,
     
      },
    },
  });

  return (
   <>
   <DarkModeContextProvider>
    <QueryClientProvider client={queryClient}>
       <RouterProvider router={Router} />
       <AppToaster/>
    </QueryClientProvider>
   </DarkModeContextProvider>

   </>
  )
}

export default App
