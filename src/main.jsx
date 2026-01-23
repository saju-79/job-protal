import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import { router } from './Router/Router.jsx'
import Authprovaider from './contexApi/Authprovaider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <Authprovaider>
      <RouterProvider router={router}></RouterProvider>
    </Authprovaider>
  </StrictMode>,
)
