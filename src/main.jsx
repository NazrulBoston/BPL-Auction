import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className='w-10/12 mx-auto'>

      <App />
    </div>
  </StrictMode>,
)
