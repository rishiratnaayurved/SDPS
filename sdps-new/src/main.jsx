import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { siteConfig } from './config/site'
import './index.css'
import './App.css'
import App from './App.jsx'

document.title = siteConfig.brandName
document.documentElement.style.setProperty('--brand-deep-green', siteConfig.colors.deepGreen)
document.documentElement.style.setProperty('--brand-primary-green', siteConfig.colors.primaryGreen)
document.documentElement.style.setProperty('--brand-orange', siteConfig.colors.orange)
document.documentElement.style.setProperty('--brand-light-green', siteConfig.colors.lightGreen)
document.documentElement.style.setProperty('--brand-white', siteConfig.colors.white)
document.documentElement.style.setProperty('--brand-dark-text', siteConfig.colors.darkText)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
