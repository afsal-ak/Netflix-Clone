import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { TitleCardsProvider } from './context/TitleCardContext.jsx'
 
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <TitleCardsProvider>
       <App /> 
    </TitleCardsProvider>
    </BrowserRouter>
  </StrictMode>,
)
