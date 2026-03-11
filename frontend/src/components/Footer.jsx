import React from 'react'
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa'

const footer = () => {
  return (
    <div className='flex flex-col gap-12 px-16 py-16 bg-black text-white'>
      {/* top section */}
      <div className='grid place-content-center gap-6 text-center'>
        <h2 className=' text-4xl font-bold'>Book your timeslot before its fully booked!</h2>
        <div className='flex items-center justify-center max-w-xl mx-auto w-full'>
        <input type="email" placeholder='Enter your email address' className='flex-grow px-10 py-4 border-2 border-r-0 border-lime-500 rounded-l-full outline-none text-sm'/>
        <button className='bg-lime-400 text-white px-8 py-4 rounded-r-full font-bold'>Join Now</button>
        </div>
      </div>


      {/* bottom section */}
      <div className='flex flex-col justify-between items-center text-center gap-6'>
        <div>
          <h2 className='text-2xl font-bold'>SCHOOL WEEKENDS</h2>
          <div className='flex justify-center gap-4 mt-3 text-lime-500'>
          <FaFacebook className='text-3xl cursor-pointer'/>
          <FaInstagram className='text-3xl cursor-pointer'/>
          <FaYoutube className='text-3xl cursor-pointer'/>
        </div>


        <div>
          <ul className='flex gap-6 justify-center text-base font-medium'>
            <li className='cursor-pointer'>HOME</li>
            <li className='cursor-pointer'>BOOKINGS</li>
            <li className='cursor-pointer'>FACILITIES</li>
            <li className='cursor-pointer'>CONTACT</li>
          </ul>
        </div>
        </div>
      </div>
      <p className='text-center text-sm mt-4'> Cancel your booking at schoolweekends@gmail.com<br/>©️ 2026 SCHOOL WEEKENDS. All rights reserved.</p>
    </div>
  )
}

export default footer