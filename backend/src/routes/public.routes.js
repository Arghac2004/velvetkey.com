import express from 'express';
import {
  getPublicProperties,
  getPublicPropertyById,
  getPublicAmenities,
} from '../controllers/public.controller.js';

const router = express.Router();

router.get('/amenities/all', getPublicAmenities);
router.get('/', getPublicProperties);
router.get('/:id', getPublicPropertyById);

export default router;
