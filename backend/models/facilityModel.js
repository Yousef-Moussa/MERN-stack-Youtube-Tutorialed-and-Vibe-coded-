import mongoose from "mongoose";

const facilitySchema = new mongoose.Schema({
    name: {type:String, required: true},
    price: {type:Number, required: true},
    description: {type:String, required: true},
    image: {type:String, required: true},
    date: {type:Number, required: true},
})

const facilityModel = mongoose.models.facility || mongoose.model('facility', facilitySchema)

export default facilityModel