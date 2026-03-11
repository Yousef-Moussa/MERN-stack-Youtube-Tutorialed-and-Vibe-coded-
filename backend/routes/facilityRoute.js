import express from 'express'
import {addFacility, listFacility, removeFacility, singleFacility} from '../controllers/facilityControllers.js'
import upload from '../middleware/multer.js'

const facilityRouter = express.Router()

facilityRouter.post('/add', upload.single("image"), addFacility)
facilityRouter.get('/list', listFacility)
facilityRouter.post('/remove', removeFacility)
facilityRouter.get('/facilities/:id', singleFacility)


export default facilityRouter