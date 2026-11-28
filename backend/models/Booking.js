import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      required: true,
      unique: true
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false
    },
    customerName: {
      type: String,
      required: true
    },
    customerEmail: {
      type: String,
      required: true
    },
    customerPhone: {
      type: String,
      default: ''
    },
    serviceId: {
      type: String,
      required: true
    },
    serviceName: {
      type: String,
      required: true
    },
    subServiceName: {
      type: String,
      required: true
    },
    professionalId: {
      type: String,
      default: ''
    },
    professionalName: {
      type: String,
      default: 'Assigned Pro'
    },
    professionalAvatar: {
      type: String,
      default: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80'
    },
    professionalRating: {
      type: Number,
      default: 4.9
    },
    date: {
      type: String,
      required: true
    },
    rawDate: {
      type: String,
      default: ''
    },
    timeSlot: {
      type: String,
      required: true
    },
    address: {
      type: String,
      required: true
    },
    addressDetails: {
      houseNo: String,
      area: String,
      city: String,
      pincode: String,
      instructions: String
    },
    status: {
      type: String,
      enum: ['Confirmed', 'Accepted', 'On The Way', 'Arrived', 'In Progress', 'Service Started', 'Completed', 'Cancelled'],
      default: 'Confirmed'
    },
    amount: {
      type: Number,
      required: true
    },
    paymentMethod: {
      type: String,
      default: 'UPI (Paid)'
    },
    bookingOtp: {
      type: String,
      default: '1234'
    },
    instructions: {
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
    },
    ratingGiven: {
      type: Number,
      default: null
    },
    feedbackComment: {
      type: String,
      default: ''
    }
  },
  { timestamps: true }
);

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;
