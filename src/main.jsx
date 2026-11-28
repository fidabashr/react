import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './PassCheck'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
