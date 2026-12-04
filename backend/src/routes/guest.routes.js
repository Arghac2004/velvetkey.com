import express from 'express';
import {
  createBooking,
  getMyTrips,
  cancelBooking,
  getWishlist,
  toggleWishlist,
  createReview,
} from '../controllers/guest.controller.js';
import { protect } from '../middlewares/auth.middleware.js';

const router = express.Router();

// All guest action routes require authenticated session
router.use(protect);

// Bookings & Trips
router.post('/bookings', createBooking);
router.get('/bookings/my-trips', getMyTrips);
router.patch('/bookings/:id/cancel', cancelBooking);

// Wishlist
router.get('/wishlist', getWishlist);
router.post('/wishlist/toggle', toggleWishlist);

// Reviews
router.post('/reviews', createReview);

export default router;
