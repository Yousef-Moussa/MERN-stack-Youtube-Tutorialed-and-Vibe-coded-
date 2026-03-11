import React from 'react'
import { RiDrinks2Fill } from "react-icons/ri";
import { GiTowel } from "react-icons/gi";
import { LuShirt } from "react-icons/lu";
import { GiSteampunkGoggles } from "react-icons/gi";
import { FaVolleyballBall } from "react-icons/fa";

const services = [
  {
    icon: <RiDrinks2Fill  size={32}/>,
    title: 'Refreshments services',
    desc: 'Vending machines available for servicing juices and water'
  },
  {
    icon: <GiTowel  size={32}/>,
    title: 'Towels',
    desc: 'Providing clean towels for sweat and shower'
  },
  {
    icon: <LuShirt   size={32}/>,
    title: 'Training bibs',
    desc: 'Wearing random shirts? we got you covered'
  },
    {
    icon: <GiSteampunkGoggles  size={32}/>,
    title: 'Swimming goggles',
    desc: 'Swimming goggles available on demand'
  },
  {
    icon: <FaVolleyballBall  size={32}/>,
    title: 'Football/Volleyball',
    desc: 'Spare footballs and volleyballs incase you came unprepared'
  }
]

const Facility = () => {
  return (
    <div className='bg-[#f8f0eb] py-16 md:px-20'>
      <div className = 'mx-auto max-w-7xl'>
        <div className='mb-12'>
          <p className='text-sm tracking-widest uppercase text-gray-500'>Services</p>
          <h2 className='text-4xl font-serif font-semibold text-gray-800'>Facilities & Services</h2>
        </div>
        <div className='grid md:grid-cols-3 sm:grid-cls-2 gap-10'>
          {
            services.map((service,index)=>(
              <div key={index} className='flex flex-col items-start space-y-3'>
                <div className='bg-lime-400 rounded-full p-5 text-black'>{service.icon}</div>
                <h3 className='text-2xl font-semibold text-gray-800'>{service.title}</h3>
                <p className='text-gray-500 max-w-xs text-sm'>{service.desc}</p>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default Facility