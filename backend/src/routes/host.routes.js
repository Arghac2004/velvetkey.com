import express from 'express';
import {
  getAmenities,
  createProperty,
  getHostProperties,
  updateProperty,
  deleteProperty,
  getHostBookings,
  getHostEarnings,
} from '../controllers/host.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import { upload } from '../middlewares/upload.middleware.js';

const router = express.Router();

// All host routes are protected
router.use(protect);

router.get('/amenities', getAmenities);
router.get('/my-properties', getHostProperties);
router.post('/properties', upload.array('images', 10), createProperty);
router.put('/properties/:id', upload.array('images', 10), updateProperty);
router.delete('/properties/:id', deleteProperty);
router.get('/bookings', getHostBookings);
router.get('/earnings', getHostEarnings);

export default router;
