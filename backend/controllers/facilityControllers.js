import facilityModel from "../models/facilityModel.js";

import {v2 as cloudinary } from 'cloudinary';

const addFacility = async (req,res) => {
    try{
        const {name, price, description} = req.body;
        const image = req.file;
        let imageUrl = ""

        if(image){
            let result = await cloudinary.uploader.upload(image.path, {resource_type: 'image'})
            imageUrl = result.secure_url
        } else{
            imageUrl= "https://via.placeholde.com/150"
        }
        const facilityData = {
            name, description, price: Number(price),
            image: imageUrl,
            date: Date.now()
        }

        const facility = new facilityModel(facilityData)
        await facility.save()

        res.json({success:true, message:"Facility added successfully"})
    }
    catch(error){
        console.log(error);
        res.json({success:false, message:"Error adding the facility"})
    }
}

const listFacility = async (req,res) => {
    try{
        const facility = await facilityModel.find({})
        res.json({success:true, facility})
    }
    catch(error){
        console.log(error);
        res.json({success:false, message:"Error listing the facility"})
    }
    

}

const removeFacility = async (req,res) => {
    try {
        await facilityModel.findByIdAndDelete(req.body._id)
        res.json({success:true, message: "Facility removed successfully"})
    } catch (error) {
        console.log(error);
        res.json({success:false, message:"Error deleting the facility"})
    }
}
const singleFacility = async (req,res) => {
    try {
        const facility = await facilityModel.findById(req.params.id)
        if(!facility) return res.json({message: "Room not found"})
            res.json({facility})
    } catch (error) {
        console.log(error);
        res.json({success:false, message:"Error fetching the facility"})      
    }
}


export {addFacility, listFacility, removeFacility, singleFacility}