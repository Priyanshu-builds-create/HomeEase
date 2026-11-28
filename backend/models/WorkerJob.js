import mongoose from 'mongoose';

const workerJobSchema = new mongoose.Schema(
  {
    jobId: {
      type: String,
      required: true,
      unique: true
    },
    booking: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Booking',
      required: false
    },
    customerName: {
      type: String,
      required: true
    },
    customerPhone: {
      type: String,
      default: ''
    },
    serviceTitle: {
      type: String,
      required: true
    },
    scheduledTime: {
      type: String,
      required: true
    },
    distance: {
      type: String,
      default: '2.5 km away'
    },
    address: {
      type: String,
      required: true
    },
    amount: {
      type: Number,
      required: true
    },
    status: {
      type: String,
      enum: ['Pending Acceptance', 'Accepted', 'Confirmed', 'On The Way', 'Arrived', 'In Progress', 'Service Started', 'Completed', 'Declined', 'Cancelled'],
      default: 'Pending Acceptance'
    },
    assignedWorkerId: {
      type: String,
      default: ''
    },
    beforeProofImage: {
      type: String,
      default: ''
    },
    afterProofImage: {
      type: String,
      default: ''
    }
  },
  { timestamps: true }
);

const WorkerJob = mongoose.model('WorkerJob', workerJobSchema);

export default WorkerJob;
