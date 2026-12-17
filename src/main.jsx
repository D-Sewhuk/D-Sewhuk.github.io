import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fontsource-variable/inter-tight'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource-variable/josefin-sans'
import '@fontsource-variable/source-sans-3'
import './index.css'
import App from './App'

// GitHub Pages sends /about to /about/ (each page has its own folder for link
// previews). Drop the trailing slash so every page has one address.
const { pathname, search, hash } = window.location
if (pathname !== import.meta.env.BASE_URL && pathname.endsWith('/')) {
  window.history.replaceState(window.history.state, '', pathname.replace(/\/+$/, '') + search + hash)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
