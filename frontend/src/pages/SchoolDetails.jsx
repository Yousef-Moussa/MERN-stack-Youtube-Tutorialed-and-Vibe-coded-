import React, {useState, useEffect} from 'react'
import {useParams} from 'react-router-dom'
import { FaShower } from "react-icons/fa";
import { TbArmchair } from "react-icons/tb";
import { RiWifiFill } from "react-icons/ri";
import { GiVendingMachine } from "react-icons/gi";
import { TbHanger } from "react-icons/tb";
import { backendUrl } from '../App';
import axios from 'axios'

const SchoolDetails = () => {
  const {id} = useParams()
  const [facility, setFacility] = useState(null)
  
  // Changed checkout to slot in state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    checkin: '',
    slot: '8:00 AM - 9:00 AM', // Default value
    friends: 1,
    facilityName: '',
    facilityId: ''
  })

  // Hardcoded Time Slots
  const timeSlots = [
    "8:00 AM - 9:00 AM",
    "9:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM"
  ];

  useEffect(() => {
    const fetchFacilityDetails = async () => {
      try {
        const response = await axios.get(`${backendUrl}/api/facility/facilities/${id}`)
        
        if (response.data.facility) {
          setFacility(response.data.facility)
          setFormData(prev => ({
            ...prev,
            facilityName: response.data.facility.name,
            facilityId: response.data.facility._id
          }))
        }
      } catch (error) {
        console.log('Error fetching facility:', error)
      }
    }
    
    fetchFacilityDetails()
  }, [id])

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // --- LOGIC: Weekend Validation ---
    if (name === 'checkin') {
        const date = new Date(value);
        const day = date.getDay(); // 0 = Sunday, 6 = Saturday
        
        if (day !== 0 && day !== 6) {
            alert("Reservations are only allowed on Saturdays and Sundays.");
            // Reset the date field
            setFormData({ ...formData, checkin: '' });
            return; 
        }
    }

    setFormData({
      ...formData,
      [name]: value
    })
  }

const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await axios.post(`${backendUrl}/api/reservations/create`, formData)
      
      // Check the success flag from the backend
      if (response.data.success) {
          alert('Reservation created successfully!')
          
          // Only clear the form if successful
          setFormData({
            name: '',
            email: '',
            phone: '',
            checkin: '',
            slot: '8:00 AM - 9:00 AM',
            friends: 1,
            facilityName: facility.name,
            facilityId: facility._id
          })
      } else {
          // Show the error message (e.g., "Slot already booked")
          alert(response.data.message)
      }

    } catch (error) {
      console.log('Error creating reservation:', error)
      alert('Error creating reservation')
    }
  }

  if (!facility) {
    return <div className='text-center py-20'>Loading...</div>
  }

  return (
    <div className='mx-auto max-w-7xl p-6 grid md:grid-cols-3 grid-cols-1 gap-8'>
      {/* left side - No Changes */}
      <div className='md:col-span-2 space-y-6'>
        <div>
          <h1 className='text-3xl font-bold'>{facility.name}</h1>
          <p className='text-xl text-lime-500 mt-1'>${facility.price}/hour</p>
        </div>
        <img src={facility.image} alt="" className='w-full rounded-lg shadow-md'></img>
        <div className='bg-gray-100 p-4 rounded-lg shadow-md'>
          <h2 className='text-xl font-semibold mb-3'>Amenities</h2>
          <div className='grid grid-cols-2 gap-4 text-gray-700'>
             {/* ... amenities icons ... */}
            <div className='flex items-center gap-2'><RiWifiFill /> Free WiFi</div>
            <div className='flex items-center gap-2'><GiVendingMachine /> Vending Machines </div>
            <div className='flex items-center gap-2'><FaShower /> Shower Area</div>
            <div className='flex items-center gap-2'><TbArmchair /> Waiting Area</div>
            <div className='flex items-center gap-2'><TbHanger /> Dressing Rooms</div>
          </div>
          <div className='mt-4'>
            <h2 className='text-lg font-semibold mb-2'>Room Description</h2>
            <p className='text-gray-600'>{facility.description}</p>
          </div>
        </div>
      </div>

      {/* right side - Form Updates */}
      <div className='bg-white p-6 rounded-lg shadow-md h-fit'>
        <h2 className='text-2xl font-bold mb-4'>Book This facility/item</h2>
        <form onSubmit={handleSubmit} className='space-y-4'>
          <input 
            type='text' name='name' value={formData.name} onChange={handleInputChange}
            placeholder='Name' className='w-full border border-gray-300 p-3 rounded-lg' required
          />
          <input 
            type='email' name='email' value={formData.email} onChange={handleInputChange}
            placeholder='Email' className='w-full border border-gray-300 p-3 rounded-lg' required
          />
          <input 
            type='tel' name='phone' value={formData.phone} onChange={handleInputChange}
            placeholder='Phone Number' className='w-full border border-gray-300 p-3 rounded-lg' required
          />
          
          {/* Check-in Date (Validated for Weekends) */}
          <div>
            <label htmlFor='checkin' className='font-bold block mb-2'>Check-in Date (Sat-Sun only)</label>
            <input 
              type='date' name='checkin' id='checkin'
              value={formData.checkin}
              onChange={handleInputChange}
              className='w-full border border-gray-300 p-3 rounded-lg'
              required
            />
          </div>

          {/* NEW: Time Slot Selection (Replaces Check-out Date) */}
          <div>
            <label htmlFor='slot' className='font-bold block mb-2'>Time Slot</label>
            <select 
              name='slot' id='slot'
              value={formData.slot}
              onChange={handleInputChange}
              className='w-full border border-gray-300 p-3 rounded-lg'
              required
            >
                {timeSlots.map((slot, index) => (
                    <option key={index} value={slot}>{slot}</option>
                ))}
            </select>
          </div>

          <div>
            <label htmlFor="friends" className='font-bold block mb-2'>Number of Friends</label>
            <select 
              name="friends" id="friends"
              value={formData.friends}
              onChange={handleInputChange}
              className='w-full p-3 mb-3 border rounded-lg focus:ring focus:ring-blue-300'
            >
              {[...Array(24).keys()].map((i) => (
                <option key={i+1} value={i+1}>{i+1} Friend(s)</option>
              ))}
            </select>
          </div>
          <button type='submit' className='w-full bg-lime-400 text-white p-3 rounded-lg hover:bg-lime-300 transition font-bold'>Book Now</button>
        </form>
      </div>
    </div>
  )
}

export default SchoolDetails