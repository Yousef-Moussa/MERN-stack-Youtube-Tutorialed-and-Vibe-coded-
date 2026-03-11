import React, {useState, useEffect} from 'react'
import { backendUrl } from '../App'
import { MdDeleteForever } from 'react-icons/md'
import axios from 'axios'
import { toast } from 'react-toastify' // Optional: for better alerts

const ListFacility = ({token}) => {
  const [list, setList] = useState([])

  const fetchFacilityList = async () => {
    try {
      const response = await axios.get(backendUrl +'/api/facility/list',{headers: {token}})
      if (response.data.success) {
        setList(response.data.facility)
      } else {
        console.log(response.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  }

  // --- NEW: Delete Handler ---
  const removeFacilityHandler = async (id) => {
    try {
        // The backend controller expects '_id' in the body
        const response = await axios.post(backendUrl + '/api/facility/remove', {_id: id}, {headers: {token}})
        if(response.data.success){
            // Refresh list after delete
            fetchFacilityList(); 
            alert(response.data.message);
        } else {
            alert(response.data.message);
        }
    } catch (error) {
        console.log(error);
    }
  }

    useEffect(()=>{
      fetchFacilityList()
    },[])

  return (
    <div>
      <p className='mb-2 font-bold text-2xl' >Facility List</p>
      <div className='flex flex-col gap-2'>
        <div className='grid grid-cols-[1fr_3fr_1fr_1fr] items-center p-2 border-b-2 border-gray-300 text-lg font-semibold'>
          <b>Image</b>
          <b>Facility Name</b>
          <b>Price</b>
          <b className='text-center'>Delete</b>
        </div>

        {
          list.map( (item,index) => (
            <div key={index}className='grid grid-cols-[1fr_3fr_1fr_1fr] items-center p-2 border-b-2 border-gray-300 text-lg'>
              <img src={item.image} alt='' className='w-[50px] h-auto'/>
              <p>{item.name}</p>
              <p>{item.price}</p>
              {/* Added onClick event here */}
              <MdDeleteForever 
                onClick={() => removeFacilityHandler(item._id)} 
                className='ml-10 text-[28px] cursor-pointer text-red-600 hover:text-red-800'
              />
            </div>
          ))
        }

      </div>
    </div>
  )
}

export default ListFacility