import React from 'react'
import bgImage from '../assets/hero.jpg'

const Hero = () => {
  return (
    <div className='relative h-screen w-full bg-cover bg-center bg-no-repeat' style={{backgroundImage :`url(${bgImage})`}}>
      <div className ='absolute inset-0 bg-gray-900 opacity-30 z-10' ></div>  
      <div className='relative z-20 flex flex-col items-center justify-center h-full text-center text-white px-4'>
        <h2 className='text-lg mb-4 tracking-widest uppercase'>Where athletes get to work</h2>
        <h1 className='text-4xl font-bold mb-6'>SCHOOL WEEKENDS</h1>
        <button className='bg-lime-500 text-black font-bold py-3 px-6 rounded-lg hover:bg-lime-600 transition'>BOOK YOUR SPORTS FACILITY</button>
      </div>
    </div>

  )
}

export default Hero