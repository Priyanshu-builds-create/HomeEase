import mongoose from 'mongoose';
import WorkerJob from '../models/WorkerJob.js';
import Booking from '../models/Booking.js';

const getJobQuery = (id) => {
  return mongoose.Types.ObjectId.isValid(id)
    ? { $or: [{ _id: id }, { jobId: id }] }
    : { jobId: id };
};

export const getWorkerJobs = async (req, res, next) => {
  try {
    let jobs = await WorkerJob.find().sort({ createdAt: -1 });

    const formatted = jobs.map(j => ({
      ...j.toObject(),
      id: j.jobId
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

export const respondToJob = async (req, res, next) => {
  try {
    const { action } = req.body; // 'accept' | 'decline'
    const status = action === 'accept' ? 'Accepted' : 'Declined';

    const job = await WorkerJob.findOneAndUpdate(
      getJobQuery(req.params.id),
      { status },
      { new: true }
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: `Job '${req.params.id}' not found`
      });
    }

    // Sync booking status if linked
    if (job.booking) {
      await Booking.findByIdAndUpdate(job.booking, {
        status: action === 'accept' ? 'Confirmed' : 'Cancelled'
      }).catch(e => console.warn('[Booking sync error]:', e.message));
    }

    res.status(200).json({
      success: true,
      message: `Job ${action === 'accept' ? 'accepted' : 'declined'} successfully`,
      data: {
        ...job.toObject(),
        id: job.jobId
      }
    });
  } catch (error) {
    next(error);
  }
};

export const updateWorkerJobStatus = async (req, res, next) => {
  try {
    const { status, beforeProofImage, afterProofImage } = req.body;
    const allowed = ['Pending Acceptance', 'Accepted', 'Confirmed', 'On The Way', 'Arrived', 'In Progress', 'Service Started', 'Completed', 'Declined', 'Cancelled'];

    if (!allowed.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid job status: ${status}. Allowed: ${allowed.join(', ')}`
      });
    }

    const updates = { status };
    if (beforeProofImage) updates.beforeProofImage = beforeProofImage;
    if (afterProofImage) updates.afterProofImage = afterProofImage;

    const job = await WorkerJob.findOneAndUpdate(
      getJobQuery(req.params.id),
      updates,
      { new: true }
    );

    if (!job) {
      return res.status(404).json({
        success: false,
        message: `Job '${req.params.id}' not found`
      });
    }

    // Map worker status to customer booking status
    let bookingStatus = status;
    if (status === 'Accepted') bookingStatus = 'Accepted';
    if (status === 'On The Way') bookingStatus = 'On The Way';
    if (status === 'Arrived') bookingStatus = 'Arrived';
    if (status === 'Service Started' || status === 'In Progress') bookingStatus = 'Service Started';
    if (status === 'Completed') bookingStatus = 'Completed';
    if (status === 'Declined' || status === 'Cancelled') bookingStatus = 'Cancelled';

    // Also update parent booking status if linked
    if (job.booking) {
      await Booking.findByIdAndUpdate(job.booking, {
        status: bookingStatus,
        ...(beforeProofImage && { beforeProofImage }),
        ...(afterProofImage && { afterProofImage })
      }).catch(e => console.warn('[Booking sync error]:', e.message));
    } else {
      // Try matching by customerName & service
      await Booking.findOneAndUpdate(
        { customerName: job.customerName, status: { $ne: 'Completed' } },
        {
          status: bookingStatus,
          ...(beforeProofImage && { beforeProofImage }),
          ...(afterProofImage && { afterProofImage })
        }
      ).catch(e => console.warn('[Booking name-sync error]:', e.message));
    }

    res.status(200).json({
      success: true,
      message: `Job status updated to ${status}`,
      data: {
        ...job.toObject(),
        id: job.jobId
      }
    });
  } catch (error) {
    next(error);
  }
};
