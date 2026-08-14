import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import HeaderHome from './pages/HeaderHome.jsx'
import FooterGlobal from './footerGlobal.jsx'
import 'bootstrap-icons/font/bootstrap-icons.css' 


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HeaderHome />
    <App />
     <FooterGlobal />
  </StrictMode>,
)
