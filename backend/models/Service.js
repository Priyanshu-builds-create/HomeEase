import mongoose from 'mongoose';

const subServiceSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  time: { type: String, default: '30-45 mins' },
  rating: { type: Number, default: 4.8 },
  description: { type: String, default: '' },
  popular: { type: Boolean, default: false },
  image: { type: String, default: '' }
});

const professionalSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  avatar: { type: String, default: '' },
  rating: { type: Number, default: 4.9 },
  reviewsCount: { type: Number, default: 100 },
  experience: { type: String, default: '5 years' },
  completedJobs: { type: Number, default: 200 },
  hourlyRate: { type: Number, default: 300 },
  badge: { type: String, default: 'Verified Pro' },
  skills: [{ type: String }],
  verified: { type: Boolean, default: true },
  available: { type: Boolean, default: true },
  responseTime: { type: String, default: '15 mins' },
  bio: { type: String, default: '' }
});

const serviceSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    title: { type: String, required: true },
    subtitle: { type: String, default: '' },
    icon: { type: String, required: true },
    image: { type: String, default: '' },
    badge: { type: String, default: 'Verified Pros' },
    rating: { type: Number, default: 4.8 },
    reviewsCount: { type: Number, default: 500 },
    startingPrice: { type: Number, required: true },
    description: { type: String, default: '' },
    subServices: [subServiceSchema],
    professionals: [professionalSchema]
  },
  { timestamps: true }
);

const Service = mongoose.model('Service', serviceSchema);

export default Service;
