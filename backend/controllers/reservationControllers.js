import reservationModels from "../models/reservationModel.js"

const createReservation = async (req, res) => {
    try {
        const {name, email, phone, checkin, slot, friends, facilityName, facilityId} = req.body
        
        // 1. Basic Validation
        if(!name || !email || !phone || !checkin || !slot || !friends || !facilityName || !facilityId){
            return res.json({success: false, message: "All fields are required"})
        }

        // 2. NEW: Check for Double Booking
        // Query the DB for a reservation with the same Facility, same Date, and same Slot
        const existingReservation = await reservationModels.findOne({ 
            facilityId, 
            checkin, 
            slot 
        })

        // If a match is found, stop the process
        if (existingReservation) {
            return res.json({
                success: false, 
                message: `The slot ${slot} is already booked for this date. Please choose another.`
            })
        }

        // 3. Create Reservation if slot is free
        const newReservation = new reservationModels({name, email, phone, checkin, slot, friends, facilityName, facilityId})
        await newReservation.save();

        res.json({success: true, message: "Reservation created successfully", reservation: newReservation})

    } catch (error) {
        console.log(error)
        res.json({success: false, message: "Error occured while creating the reservation"})
    }
}

const getAllReservation = async (req, res) => {
    try {
        const reservations = await reservationModels.find()
        res.json(reservations)
    } catch (error) {
        console.log(error)
        res.json({message: "Error fetching the reservation"})
    }
}

const deleteReservation = async (req, res) => {
    try {
        const {id} = req.params
        await reservationModels.findByIdAndDelete(id)
        res.json({success: true, message: "Reservation deleted successfully"}) // Added success: true flag
    } catch (error) {
        console.log(error)
        res.json({success: false, message: "Error deleting the reservation"})
    }
}

export {createReservation, getAllReservation, deleteReservation}