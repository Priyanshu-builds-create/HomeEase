import mongoose from 'mongoose';
import Booking from '../models/Booking.js';
import WorkerJob from '../models/WorkerJob.js';

const getBookingQuery = (id) => {
  return mongoose.Types.ObjectId.isValid(id)
    ? { $or: [{ _id: id }, { bookingId: id }] }
    : { bookingId: id };
};

export const createBooking = async (req, res, next) => {
  try {
    const {
      serviceId,
      serviceName,
      subServiceName,
      professionalId,
      professionalName,
      professionalAvatar,
      professionalRating,
      date,
      rawDate,
      timeSlot,
      address,
      addressDetails,
      amount,
      paymentMethod,
      instructions
    } = req.body;

    const bookingId = `HE-${Math.floor(10000 + Math.random() * 90000)}`;
    const bookingOtp = Math.floor(1000 + Math.random() * 9000).toString();

    const customerName = req.user?.name || addressDetails?.fullName || 'Valued Customer';
    const customerEmail = req.user?.email || 'customer@homeease.com';
    const customerPhone = req.user?.phone || addressDetails?.phone || '+91 98765 43210';

    const booking = await Booking.create({
      bookingId,
      user: req.user?._id || undefined,
      customerName,
      customerEmail,
      customerPhone,
      serviceId: serviceId || 'service',
      serviceName: serviceName || 'Home Service',
      subServiceName: subServiceName || 'Standard Service',
      professionalId: professionalId || '',
      professionalName: professionalName || 'Assigned Pro',
      professionalAvatar: professionalAvatar || 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80',
      professionalRating: professionalRating || 4.9,
      date: date || 'Tomorrow, 10:00 AM',
      rawDate: rawDate || new Date().toISOString().split('T')[0],
      timeSlot: timeSlot || '10:00 AM',
      address: typeof address === 'string' ? address : `${addressDetails?.houseNo || ''}, ${addressDetails?.area || ''}, ${addressDetails?.city || ''}`,
      addressDetails: addressDetails || {},
      status: 'Confirmed',
      amount: Number(amount) || 299,
      paymentMethod: paymentMethod || 'UPI (Paid)',
      bookingOtp,
      instructions: instructions || addressDetails?.instructions || ''
    });

    // Create corresponding job in Worker Job stream
    await WorkerJob.create({
      jobId: `JOB-${Math.floor(1000 + Math.random() * 9000)}`,
      booking: booking._id,
      customerName,
      customerPhone,
      serviceTitle: `${subServiceName || serviceName}`,
      scheduledTime: `${date}, ${timeSlot}`,
      distance: '1.8 km away',
      address: booking.address,
      amount: booking.amount,
      status: 'Pending Acceptance'
    }).catch((e) => console.warn('[WorkerJob Creation Notice]:', e.message));

    res.status(201).json({
      success: true,
      message: 'Booking confirmed successfully',
      data: {
        ...booking.toObject(),
        id: booking.bookingId
      }
    });
  } catch (error) {
    next(error);
  }
};

export const getMyBookings = async (req, res, next) => {
  try {
    let query = {};
    if (req.user) {
      query.$or = [{ user: req.user._id }, { customerEmail: req.user.email }];
    }

    const bookings = await Booking.find(query).sort({ createdAt: -1 });

    const formatted = bookings.map(b => ({
      ...b.toObject(),
      id: b.bookingId
    }));

    res.status(200).json({
      success: true,
      count: formatted.length,
      data: formatted
    });
  } catch (error) {
    next(error);
  }
};

export const getBookingById = async (req, res, next) => {
  try {
    const booking = await Booking.findOne(getBookingQuery(req.params.id));

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: `Booking '${req.params.id}' not found`
      });
    }

    res.status(200).json({
      success: true,
      data: {
        ...booking.toObject(),
        id: booking.bookingId
      }
    });
  } catch (error) {
    next(error);
  }
};

export const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowed = ['Confirmed', 'Accepted', 'On The Way', 'Arrived', 'In Progress', 'Service Started', 'Completed', 'Cancelled'];

    if (!allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status: ${status}. Allowed: ${allowed.join(', ')}`
      });
    }

    const booking = await Booking.findOneAndUpdate(
      getBookingQuery(req.params.id),
      { status },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: `Booking '${req.params.id}' not found`
      });
    }

    // Sync corresponding WorkerJob if it exists
    await WorkerJob.findOneAndUpdate(
      { $or: [{ booking: booking._id }, { jobId: booking.bookingId }] },
      { status: status === 'Cancelled' ? 'Cancelled' : status }
    ).catch(e => console.warn('[WorkerJob sync notice]:', e.message));

    res.status(200).json({
      success: true,
      message: `Booking status updated to ${status}`,
      data: {
        ...booking.toObject(),
        id: booking.bookingId
      }
    });
  } catch (error) {
    next(error);
  }
};

export const rescheduleBooking = async (req, res, next) => {
  try {
    const { date, timeSlot } = req.body;

    if (!date || !timeSlot) {
      return res.status(400).json({
        success: false,
        message: 'Please provide both date and timeSlot for rescheduling'
      });
    }

    const booking = await Booking.findOneAndUpdate(
      getBookingQuery(req.params.id),
      {
        date: `${date}, ${timeSlot}`,
        timeSlot,
        status: 'Confirmed'
      },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: `Booking '${req.params.id}' not found`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Booking rescheduled successfully',
      data: {
        ...booking.toObject(),
        id: booking.bookingId
      }
    });
  } catch (error) {
    next(error);
  }
};

export const submitBookingReview = async (req, res, next) => {
  try {
    const { rating, feedback } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid rating between 1 and 5'
      });
    }

    const booking = await Booking.findOneAndUpdate(
      getBookingQuery(req.params.id),
      {
        ratingGiven: Number(rating),
        feedbackComment: feedback || ''
      },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: `Booking '${req.params.id}' not found`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Thank you for your rating & feedback!',
      data: {
        ...booking.toObject(),
        id: booking.bookingId
      }
    });
  } catch (error) {
    next(error);
  }
};

export const uploadJobProof = async (req, res, next) => {
  try {
    const { beforeImage, afterImage } = req.body;

    const updates = {};
    if (beforeImage) updates.beforeProofImage = beforeImage;
    if (afterImage) updates.afterProofImage = afterImage;

    const booking = await Booking.findOneAndUpdate(
      getBookingQuery(req.params.id),
      updates,
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: `Booking '${req.params.id}' not found`
      });
    }

    res.status(200).json({
      success: true,
      message: 'Job proof photos saved successfully',
      data: {
        ...booking.toObject(),
        id: booking.bookingId
      }
    });
  } catch (error) {
    next(error);
  }
};
