import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Homepage from './pages/Homepage'
import SchoolDetails from './pages/SchoolDetails'
import Footer from './components/Footer'


export const backendUrl = 'http://localhost:4000'

export const App = () => {
  return (
    <div>
      
      <Navbar/>
      <Routes>
         <Route path='/' element={<Homepage />} />
         <Route path='/facility/:id' element = {<SchoolDetails />} />
      </Routes>
      <Footer />
    </div>
  )
}


export default App