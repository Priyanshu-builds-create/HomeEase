import express from 'express';
import {
  getAdminStats,
  getAdminUsers,
  getAdminBookings,
  getAdminVerifications,
  updateAdminVerification
} from '../controllers/adminController.js';
import { optionalProtect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/stats', optionalProtect, getAdminStats);
router.get('/users', optionalProtect, getAdminUsers);
router.get('/bookings', optionalProtect, getAdminBookings);
router.get('/verifications', optionalProtect, getAdminVerifications);
router.patch('/verifications/:id', optionalProtect, updateAdminVerification);

export default router;
