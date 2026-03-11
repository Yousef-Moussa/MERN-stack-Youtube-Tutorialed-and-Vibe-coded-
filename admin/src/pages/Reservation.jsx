import React, {useEffect, useState} from 'react'
import { backendUrl } from '../App'
import axios from 'axios'

const Reservation = () => {
  const [reservations, setReservations] = useState([])

  const fetchReservation = async () => {
      try {
        const response = await axios.get(backendUrl + '/api/reservations/get')
        setReservations(response.data)
      } catch (error) {
        console.log(error);
      }
    }

  useEffect(()=>{
    fetchReservation()
  },[])

  // --- NEW: Delete Handler ---
  const deleteReservationHandler = async (id) => {
      if(window.confirm("Are you sure you want to delete this reservation?")){
          try {
              const response = await axios.delete(backendUrl + '/api/reservations/delete/' + id);
              if(response.data.success){
                  fetchReservation(); // Refresh list
              } else {
                  alert("Error deleting");
              }
          } catch (error) {
              console.log(error);
          }
      }
  }

  return (
    <div className='min-h-screen' >
      <h2 className='text-3xl font-bold text-gray-700 text-center mb-6'>Facilities reservation</h2>
      <div className='overflow-x-auto'>
        <table className='w-full shadow-lg rounded-xl'>
          <thead>
            <tr className='bg-fuchsia-600 text-left text-white'>
              <th className='p-3'>Facility Name</th>
              <th className='p-3'>Name</th>
              <th className='p-3'>Email</th>
              <th className='p-3'>Phone</th>
              <th className='p-3'>Friends</th>
              <th className='p-3'>Check-in</th>
              <th className='p-3'>Time Slot</th> {/* Changed Header */}
              <th className='p-3'>Delete</th>
            </tr>
          </thead>
          <tbody>
            {
              reservations.length === 0 ? (
                <tr>
                  <td colSpan = "8" className='p-4 text-center'>No Reservations Available</td>
                </tr>
              ) : (
                reservations.map((res,index) =>(
                  <tr key={index} className='border-b hover:bg-gray-300'>
                    <td className='p-3'>{res.facilityName}</td>
                    <td className='p-3'>{res.name}</td>
                    <td className='p-3'>{res.email}</td>
                    <td className='p-3'>{res.phone}</td>
                    <td className='p-3'>{res.friends}</td>
                    <td className='p-3'>{res.checkin}</td>
                    <td className='p-3'>{res.slot || res.checkout}</td> {/* Handle old and new data */}
                    <td>
                      {/* Added onClick */}
                      <button 
                        onClick={() => deleteReservationHandler(res._id)} 
                        className='bg-red-500 hover:bg-red-700 text-white px-3 py-1 rounded cursor-pointer'
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Reservation