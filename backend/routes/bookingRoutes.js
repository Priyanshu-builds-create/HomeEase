import express from 'express';
import {
  createBooking,
  getMyBookings,
  getBookingById,
  updateBookingStatus,
  rescheduleBooking,
  submitBookingReview,
  uploadJobProof
} from '../controllers/bookingController.js';
import { optionalProtect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', optionalProtect, createBooking);
router.get('/my', optionalProtect, getMyBookings);
router.get('/:id', optionalProtect, getBookingById);
router.patch('/:id/status', optionalProtect, updateBookingStatus);
router.patch('/:id/reschedule', optionalProtect, rescheduleBooking);
router.post('/:id/review', optionalProtect, submitBookingReview);
router.patch('/:id/proof', optionalProtect, uploadJobProof);

export default router;
