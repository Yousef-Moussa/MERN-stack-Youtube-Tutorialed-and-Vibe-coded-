import mongoose from "mongoose";

const reservationSchema = new mongoose.Schema({
    name: {type: String, required:true},
    email: {type: String, required:true},
    phone: {type: String, required:true},
    checkin: {type: String, required:true},
    slot: {type: String, required:true}, // Changed from checkout to slot
    friends: {type: String, required:true},
    facilityName: {type: String, required:true},
    facilityId: {type: String, required:true},
})

export default mongoose.model("Reservation", reservationSchema)