import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import { BookmarksProvider } from './context/BookmarksContext'
import { CafesProvider } from './context/CafesContext'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CafesProvider>
          <BookmarksProvider>
            <App />
          </BookmarksProvider>
        </CafesProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
