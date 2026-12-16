import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './app/router'
import { CompanyProvider } from './config/CompanyContext'
import './index.css'

const root = document.getElementById('root')
if (!root) {
  throw new Error('Missing root element')
}

createRoot(root).render(
  <StrictMode>
    <CompanyProvider>
      <RouterProvider router={router} />
    </CompanyProvider>
  </StrictMode>,
)
