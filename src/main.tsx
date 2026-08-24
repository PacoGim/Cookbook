import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from "react-router-dom"
import './index.css'
import './reset.css'
import '../public/fonts/Quicksand.css'
import '../public/fonts/PlayPenSans.css'
import Router from './Router.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <div className='header'>
        Cookbook
      </div>
      <div className='app'>
        <Router />
      </div>
      <div className="footer">
        Cooked with ❤️ by Paco Gimeno · MIT License · {new Date().getFullYear()}
      </div>
    </HashRouter>
  </StrictMode>
)
