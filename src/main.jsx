import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Home from './pages/Home.jsx'
import ErrorPage from './pages/ErrorPage.jsx'
import Library from './pages/Library.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '*',
    element: <ErrorPage />
  },
  {
    path: '/library',
    element: <Library /> 
  }
])

createRoot(document.getElementById('root')).render(



  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)
