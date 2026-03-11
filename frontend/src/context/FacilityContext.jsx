import React, { createContext, useState, useEffect } from "react";
import { facilityData } from "../assets/asset";
import axios from "axios"
import { backendUrl } from "../App";

export const FacilityContext = createContext()




const FacilityContextProvider = ({children}) => {
    const [facility, setFacility] = useState(facilityData)


    const fetchFacilityDetails = async () => {
        try {
            const response = await axios.get(`${backendUrl}/api/facility/list`)
            if (response.data.success) {
                setFacility(response.data.facility)
            } else {
                console.log(response.data.message);
                
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=>{
        fetchFacilityDetails()
    },[])

    return(
        <FacilityContext.Provider value={facility}>
            {children}
        </FacilityContext.Provider>
    )
}

export default FacilityContextProvider