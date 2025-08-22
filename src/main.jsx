import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import page1 from './page1.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <page1 />
  </StrictMode>,
)