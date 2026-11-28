import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import RatingStars from '../components/common/RatingStars';

export default function HomePage() {
  const { categories, setCategoryForBooking } = useApp();
  const navigate = useNavigate();

  const [searchLocation, setSearchLocation] = useState('Delhi NCR');
  const [searchService, setSearchService] = useState('');

  const handleHeroSearch = (e) => {
    e.preventDefault();
    if (!searchService.trim()) {
      navigate('/services/electrician');
      return;
    }
    const q = searchService.toLowerCase();
    const match = categories.find(c =>
      c.name.toLowerCase().includes(q) ||
      c.title.toLowerCase().includes(q) ||
      c.subServices.some(s => s.name.toLowerCase().includes(q))
    );
    if (match) {
      navigate(`/services/${match.id}`);
    } else {
      navigate('/services/electrician');
    }
  };

  const topProfessionals = [
    {
      id: "elec-1",
      name: "Vikram Sharma",
      trade: "Master Electrician",
      category: "electrician",
      rating: 4.9,
      reviews: 184,
      experience: "8 yrs exp",
      rate: 350,
      avatar: "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "plumb-1",
      name: "Rajesh Sharma",
      trade: "Licensed Plumber",
      category: "plumbing",
      rating: 4.9,
      reviews: 310,
      experience: "10 yrs exp",
      rate: 350,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "clean-1",
      name: "Pooja & Team",
      trade: "Deep Cleaning Expert",
      category: "cleaning",
      rating: 4.9,
      reviews: 410,
      experience: "6 yrs exp",
      rate: 350,
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80"
    },
    {
      id: "carp-1",
      name: "Dinesh Carpenter",
      trade: "Master Woodworker",
      category: "carpenter",
      rating: 4.8,
      reviews: 220,
      experience: "12 yrs exp",
      rate: 400,
      avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80"
    }
  ];

  const testimonials = [
    {
      name: "Ananya Mehra",
      location: "Sector 50, Gurgaon",
      service: "Electrician & Wiring",
      comment: "Booked an electrician for my MCB replacement. Vikram arrived in 20 minutes, diagnosed the tripping issue in no time, and charged standard platform rate. Incredible service!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80"
    },
    {
      name: "Karan Singhal",
      location: "Indiranagar, Bengaluru",
      service: "Deep Home Cleaning",
      comment: "HomeEase deep cleaning team made our new flat look brand new before our housewarming. The bathroom descaling and sofa vacuuming was immaculate.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
    },
    {
      name: "Meera Nair",
      location: "Andheri West, Mumbai",
      service: "Plumbing Repair",
      comment: "Had an emergency water leak at 8 PM. Rajesh from HomeEase was at my doorstep quickly and resolved it cleanly. Transparent pricing and no surprise charges!",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
    }
  ];

  return (
    <div className="space-y-16 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-surface-container-low pt-12 pb-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold border border-primary/20">
                <span className="material-symbols-outlined text-base">verified</span>
                India's Most Trusted Home Services Network
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 tracking-tight leading-[1.1]">
                Trusted Home Services. <br />
                <span className="text-primary bg-gradient-to-r from-primary to-blue-700 bg-clip-text text-transparent">
                  One Simple Platform.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-gray-600 max-w-xl leading-relaxed">
                Connect with background-verified electricians, plumbers, carpenters, cleaners, chefs, and mechanics in under 60 seconds with upfront pricing and guaranteed satisfaction.
              </p>

              {/* Hero Search Box */}
              <div className="bg-white p-3 rounded-3xl shadow-xl shadow-blue-950/5 border border-gray-200/80 max-w-xl">
                <form onSubmit={handleHeroSearch} className="flex flex-col sm:flex-row gap-2">
                  <div className="flex items-center gap-2 px-3 py-2 bg-surface-container rounded-2xl sm:w-1/3">
                    <span className="material-symbols-outlined text-primary text-lg">location_on</span>
                    <select
                      value={searchLocation}
                      onChange={(e) => setSearchLocation(e.target.value)}
                      className="bg-transparent text-xs font-bold text-gray-800 focus:outline-none w-full cursor-pointer"
                    >
                      <option value="Delhi NCR">Delhi NCR</option>
                      <option value="Mumbai">Mumbai</option>
                      <option value="Bengaluru">Bengaluru</option>
                      <option value="Hyderabad">Hyderabad</option>
                    </select>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 bg-surface-container rounded-2xl flex-1">
                    <span className="material-symbols-outlined text-gray-400 text-lg">search</span>
                    <input
                      type="text"
                      value={searchService}
                      onChange={(e) => setSearchService(e.target.value)}
                      placeholder="What service do you need?"
                      className="bg-transparent text-xs font-semibold text-gray-800 focus:outline-none w-full placeholder:text-gray-400"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-primary hover:bg-primary-hover text-white text-xs font-bold rounded-2xl shadow-md transition-all shrink-0 flex items-center justify-center gap-1.5"
                  >
                    Find Pros
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </button>
                </form>
                {/* Popular Search Tags */}
                <div className="flex items-center gap-2 mt-3 px-2 text-[11px] text-gray-500 overflow-x-auto">
                  <span className="font-bold text-gray-700 shrink-0">Trending:</span>
                  <button onClick={() => navigate('/services/electrician')} className="hover:text-primary underline">AC Repair</button>
                  <span>•</span>
                  <button onClick={() => navigate('/services/cleaning')} className="hover:text-primary underline">Deep Cleaning</button>
                  <span>•</span>
                  <button onClick={() => navigate('/services/plumbing')} className="hover:text-primary underline">Tap Leak</button>
                  <span>•</span>
                  <button onClick={() => navigate('/services/carpenter')} className="hover:text-primary underline">Sofa Assembly</button>
                </div>
              </div>

              {/* Stats Highlights */}
              <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg border-t border-gray-200/70">
                <div>
                  <p className="text-xl sm:text-2xl font-black text-gray-900">4.8 / 5</p>
                  <p className="text-xs text-gray-500 font-medium">Over 50,000+ Reviews</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-black text-gray-900">30 Mins</p>
                  <p className="text-xs text-gray-500 font-medium">Average Arrival Time</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-black text-gray-900">10,000+</p>
                  <p className="text-xs text-gray-500 font-medium">Verified Technicians</p>
                </div>
              </div>
            </div>

            {/* Right Hero Visual */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md">
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <img
                    src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&auto=format&fit=crop&q=80"
                    alt="Professional home services"
                    className="w-full h-[460px] object-cover"
                  />
                </div>
                {/* Floating Highlight Card 1 */}
                <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3 animate-in fade-in slide-in-from-bottom-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                    <span className="material-symbols-outlined text-2xl">verified</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">100% Guaranteed</p>
                    <p className="text-[11px] text-gray-500">Free rework on any defects</p>
                  </div>
                </div>
                {/* Floating Highlight Card 2 */}
                <div className="absolute -top-4 -right-4 bg-white/95 backdrop-blur-md px-4 py-2.5 rounded-2xl shadow-lg border border-gray-100 flex items-center gap-2">
                  <span className="material-symbols-outlined text-amber-400 fill text-xl">star</span>
                  <span className="text-xs font-black text-gray-900">4.9 Star Rating</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider mb-1">
              <span className="material-symbols-outlined text-sm">grid_view</span>
              Categories
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Explore Our Trusted Services
            </h2>
          </div>
          <Link
            to="/services/electrician"
            className="text-xs font-bold text-primary hover:text-primary-hover flex items-center gap-1"
          >
            View All Services & Packages
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/services/${cat.id}`}
              onClick={() => setCategoryForBooking(cat.id)}
              className="group bg-white rounded-3xl p-5 border border-gray-200/80 hover:border-primary/40 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative rounded-2xl overflow-hidden mb-4 h-36 bg-gray-100">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5 w-9 h-9 rounded-xl bg-white/90 backdrop-blur-md text-primary flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-xl">{cat.icon}</span>
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/60 text-white text-[10px] font-bold backdrop-blur-xs">
                    {cat.badge}
                  </div>
                </div>

                <h3 className="text-base font-bold text-gray-900 group-hover:text-primary transition-colors">
                  {cat.name} Services
                </h3>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                  {cat.subtitle}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-400 font-semibold uppercase">Starts at</span>
                  <p className="text-sm font-black text-gray-900">₹{cat.startingPrice}</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-surface-container group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Top Rated Professionals Carousel / Grid */}
      <section className="bg-surface-container-low py-16 border-y border-gray-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1">
                <span className="material-symbols-outlined text-sm">stars</span>
                Top Performers
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
                Top-Rated Verified Experts Near You
              </h2>
            </div>
            <Link
              to="/services/electrician"
              className="text-xs font-bold text-primary hover:text-primary-hover flex items-center gap-1"
            >
              Browse All Professionals
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topProfessionals.map((pro) => (
              <div
                key={pro.id}
                className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-3">
                    <img
                      src={pro.avatar}
                      alt={pro.name}
                      className="w-14 h-14 rounded-2xl object-cover border-2 border-primary/20"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">{pro.name}</h4>
                      <p className="text-xs text-primary font-semibold">{pro.trade}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <RatingStars rating={pro.rating} size="text-xs" />
                        <span className="text-[10px] text-gray-400">({pro.reviews})</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs py-2 px-3 rounded-xl bg-surface-container-low text-gray-600 mb-3">
                    <span>{pro.experience}</span>
                    <span className="font-bold text-gray-900">₹{pro.rate}/hr</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setCategoryForBooking(pro.category);
                    navigate(`/book/${pro.category}?worker=${pro.id}`);
                  }}
                  className="w-full py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-xs transition-colors flex items-center justify-center gap-1"
                >
                  Book Instant
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary uppercase tracking-wider mb-1">
            <span className="material-symbols-outlined text-sm">sync</span>
            Simple 3-Step Process
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
            How HomeEase Works
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            Get your home repair, cleaning, or maintenance done without any stress.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="bg-white p-8 rounded-3xl border border-gray-200/80 shadow-xs relative text-center space-y-4">
            <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center mx-auto text-2xl font-black shadow-sm">
              1
            </div>
            <h3 className="text-base font-bold text-gray-900">Choose Your Service</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Select from over 50+ curated home services with standard transparent pricing and customizable packages.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-200/80 shadow-xs relative text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto text-2xl font-black shadow-sm">
              2
            </div>
            <h3 className="text-base font-bold text-gray-900">Pick Date & Time Slot</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Select a time that suits your convenience. A background-verified expert will arrive on schedule.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-gray-200/80 shadow-xs relative text-center space-y-4">
            <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto text-2xl font-black shadow-sm">
              3
            </div>
            <h3 className="text-base font-bold text-gray-900">Relax with 30-Day Warranty</h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              Pay securely via UPI, Card, or Cash upon completion. Enjoy full rework guarantee if not satisfied.
            </p>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-white py-16 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              Loved by Thousands of Homeowners
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 mt-1">
              Read real experiences from happy consumers across India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-surface-container-low p-6 rounded-3xl border border-gray-200/70 space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-11 h-11 rounded-full object-cover border border-primary/20"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-gray-900">{t.name}</h4>
                    <p className="text-[10px] text-gray-500">{t.location}</p>
                  </div>
                </div>
                <RatingStars rating={t.rating} size="text-xs" />
                <p className="text-xs text-gray-600 leading-relaxed">
                  "{t.comment}"
                </p>
                <div className="pt-2 border-t border-gray-200 text-[10px] font-bold text-primary">
                  Service: {t.service}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join as Worker CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-primary-dark via-primary to-blue-800 text-white p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="px-3 py-1 rounded-full bg-white/20 text-xs font-bold tracking-wider uppercase">
              Partner With Us
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
              Are you a skilled technician or contractor?
            </h2>
            <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
              Grow your income with guaranteed daily booking requests, instant weekly payouts, and free technical equipment support.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/register/worker"
                className="px-6 py-3 bg-white text-primary text-xs font-bold rounded-2xl shadow hover:bg-gray-100 transition-colors"
              >
                Register as a Worker
              </Link>
              <Link
                to="/role-select"
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/30 text-xs font-bold rounded-2xl transition-colors"
              >
                Learn More About Roles
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
