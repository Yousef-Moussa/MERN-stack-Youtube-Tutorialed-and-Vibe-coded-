import React, { useState } from 'react'
import Login from './components/Login'
import {Route, Routes} from 'react-router-dom'
import Sidebar from './components/Sidebar'
import AddFacility from './pages/AddFacility'
import ListFacility from './pages/ListFacility'
import Reservation from './pages/Reservation'
import { useEffect } from 'react'
// import {ToastContainer} from "react-toastify"


export const backendUrl = 'http://localhost:4000'

const App = () => {
  const [token, setToken] = useState(localStorage.getItem('token'))
  
  useEffect( ()=>{
    localStorage.setItem('token',token)
  },[token])

  return (
    <div className='bg-white min-h-screen'>
      {/* <ToastContainer /> */}
      {
        !token ? (
          <Login setToken={setToken}/>
        ) : (
          <>
          <div className='flex w-full'>
            <Sidebar setToken={setToken}/>
            <div className='w-[70%] ml-[max(5ww,25px)] my-8 text-black text-base'>
              <Routes>
                <Route path='/add' element={<AddFacility token={token}/>} />
                <Route path='/list' element={<ListFacility token={token}/>} />
                <Route path='/reservation' element={<Reservation/>} />
              </Routes>
            </div>
          </div>
          </>
        )
      }

    </div>
  )
}

export default App