// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import FacilityContextProvider from './context/FacilityContext.jsx'

createRoot(document.getElementById('root')).render(

    <FacilityContextProvider>
    <BrowserRouter>
    <App />
    </BrowserRouter>
    </FacilityContextProvider>
    

)
