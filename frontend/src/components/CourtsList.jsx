import React, { useContext } from 'react'
import { FacilityContext } from '../context/FacilityContext'
import { FaShower , FaSwimmingPool , FaUserFriends } from "react-icons/fa";
import { TbArmchair } from "react-icons/tb";
import { RiWifiFill } from "react-icons/ri";
import { GiVendingMachine } from "react-icons/gi";
import {Link} from 'react-router-dom';

const amentiesList = [
  {label: 'Free WiFi', icon: <RiWifiFill />},
  {label: 'Vending machines', icon: <GiVendingMachine />},
  {label: 'Shower', icon:<FaShower />},
  {label: 'Waiting Area', icon: <TbArmchair />}
]

const CourtsList = () => {
  const facility = useContext(FacilityContext)

  console.log('facilities', facility);
  
  return (
    <div className='bg-[#f7f0eb] py-16 px-4'>
      <div className='max-w-6xl mx-auto'>
        <h2 className='text-4xl font-serif text-center mb-12 text-gray-800'> Book your court <br/> and bring Your friends</h2>

        <div className='grid grid-cols-2 gap-10'>
          {
            facility && facility.length > 0 ? (facility.map((localFacility, index) => {
              const {_id, image, name, price} = localFacility  // ← Changed: id to _id
              return(
                <div key={index} className='bg-white shadow rounded-lg overflow-hidden'>
                  <Link to={`/facility/${_id}`}>  {/* ← Changed: id to _id */}
                    <img src={image} alt="" className='w-full h-80 object-cover'/>
                  </Link>
                  
                  <div className='p-5'>
                    <h3 className='text-2xl font-semibold text-gray-800 mb-1'>{name}</h3>
                    <p className='text-gray-600 text-lg mb-4'>${price}</p>
                    <div className='grid grid-cols-2 gap-4 text-bass text-gray-700'>
                      {
                        amentiesList.map((amenity, idx) => (
                          <div key={idx} className='flex items-center gap-2'>
                            {amenity.icon} <span>{amenity.label}</span>
                          </div>
                        ))
                      }
                    </div>
                  </div>
                </div>
              )
            })) : ( <p className='text-gray-500 text-center col-span-full'>no rooms available</p>)
          }
        </div>
      </div>
    </div>
  )
}

export default CourtsList