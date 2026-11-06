import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'
import App from './App.jsx'
import Navbar from './Navbar.jsx'
import Catalogo from './Catalogo.jsx'
import PassoaPasso from './PassoaPasso.jsx'
import Referencia from './Referencia.jsx'
import Footer from './Footer.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Navbar />
    <App />
    <Catalogo />
    <PassoaPasso />
    <Referencia />
    <Footer />
  </StrictMode>,
)
