import React, { createContext, useContext, useState, useEffect } from 'react';
import { SERVICE_CATEGORIES, INITIAL_BOOKINGS, INITIAL_WORKER_REQUESTS, INITIAL_VERIFICATION_QUEUE } from '../data/servicesData';
import { authAPI, servicesAPI, bookingsAPI, workerAPI } from '../services/api';

const AppContext = createContext();

export function AppProvider({ children }) {
  // Current active user state
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('homeease_user');
    if (savedUser) {
      try {
        return JSON.parse(savedUser);
      } catch (e) {
        console.error('Failed to parse saved user:', e);
      }
    }
    return {
      id: "user-101",
      name: "Priyanshu",
      email: "priyanshu@example.com",
      phone: "+91 98765 43210",
      role: "consumer", // "consumer" | "worker" | "admin" | "guest"
      location: "Delhi NCR",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
    };
  });

  // Dynamic Service categories from database
  const [categories, setCategories] = useState(SERVICE_CATEGORIES);

  // Bookings list for Consumer Dashboard
  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('homeease_bookings');
    return saved ? JSON.parse(saved) : INITIAL_BOOKINGS;
  });

  // Worker active requests
  const [workerJobs, setWorkerJobs] = useState(() => {
    const saved = localStorage.getItem('homeease_worker_jobs');
    return saved ? JSON.parse(saved) : INITIAL_WORKER_REQUESTS;
  });

  // Worker availability state
  const [workerOnline, setWorkerOnline] = useState(true);

  // Admin Verification Queue
  const [verificationQueue, setVerificationQueue] = useState(() => {
    const saved = localStorage.getItem('homeease_verifications');
    return saved ? JSON.parse(saved) : INITIAL_VERIFICATION_QUEUE;
  });

  // Load live data from Backend API on mount
  useEffect(() => {
    // 1. Fetch live services
    servicesAPI.getAll()
      .then(res => {
        if (res.success && res.data && res.data.length > 0) {
          setCategories(res.data);
        }
      })
      .catch(e => console.warn('[Services Sync Notice]:', e.message));

    // 2. Fetch live bookings
    bookingsAPI.getMyBookings()
      .then(res => {
        if (res.success && res.data && res.data.length > 0) {
          setBookings(res.data);
        }
      })
      .catch(e => console.warn('[Bookings Sync Notice]:', e.message));

    // 3. Fetch live worker jobs
    workerAPI.getJobs()
      .then(res => {
        if (res.success && res.data && res.data.length > 0) {
          setWorkerJobs(res.data);
        }
      })
      .catch(e => console.warn('[Worker Jobs Sync Notice]:', e.message));
  }, []);

  // Verify / hydrate user from backend token on mount
  useEffect(() => {
    const token = localStorage.getItem('homeease_token');
    if (token) {
      authAPI.getMe()
        .then((res) => {
          if (res.success && res.user) {
            const user = {
              id: res.user._id || res.user.id,
              _id: res.user._id || res.user.id,
              name: res.user.name,
              email: res.user.email,
              phone: res.user.phone || '',
              role: res.user.role || 'consumer',
              location: res.user.address || 'Delhi NCR',
              avatar: res.user.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
            };
            setCurrentUser(user);
            localStorage.setItem('homeease_user', JSON.stringify(user));
          }
        })
        .catch((err) => {
          console.warn('[Auth] Session token expired or invalid:', err.message);
          localStorage.removeItem('homeease_token');
          localStorage.removeItem('homeease_user');
        });
    }
  }, []);

  // Global booking draft state for the checkout funnel
  const [bookingDraft, setBookingDraft] = useState({
    category: SERVICE_CATEGORIES[0], // default Electrician
    subServices: [SERVICE_CATEGORIES[0].subServices[0]],
    professional: SERVICE_CATEGORIES[0].professionals[0],
    date: "Tomorrow, Sep 6",
    timeSlot: "10:00 AM",
    address: {
      fullName: "Priyanshu",
      phone: "+91 98765 43210",
      houseNo: "Flat 402, Sunshine Heights",
      area: "Sector 62",
      city: "Noida, Delhi NCR",
      pincode: "201301",
      instructions: "Ring the bell and call if needed."
    },
    promoCode: null,
    discountAmount: 0,
    paymentMethod: "UPI"
  });

  // Save changes to localStorage for persistence
  useEffect(() => {
    localStorage.setItem('homeease_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('homeease_worker_jobs', JSON.stringify(workerJobs));
  }, [workerJobs]);

  useEffect(() => {
    localStorage.setItem('homeease_verifications', JSON.stringify(verificationQueue));
  }, [verificationQueue]);

  // Auth actions
  const switchRole = (newRole) => {
    let name = "Priyanshu";
    if (newRole === "worker") name = "Rahul Kumar (Electrician Pro)";
    if (newRole === "admin") name = "Admin Manager";
    setCurrentUser(prev => ({ ...prev, role: newRole, name }));
  };

  const loginUser = async (email, password, role = "consumer") => {
    try {
      const response = await authAPI.login({ email, password });
      if (response.success && response.user) {
        const user = {
          id: response.user._id || response.user.id,
          _id: response.user._id || response.user.id,
          name: response.user.name,
          email: response.user.email,
          phone: response.user.phone || '',
          role: response.user.role || role,
          location: response.user.address || 'Delhi NCR',
          avatar: response.user.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
        };
        setCurrentUser(user);
        localStorage.setItem('homeease_token', response.token);
        localStorage.setItem('homeease_user', JSON.stringify(user));
        notify(`Welcome back, ${user.name}!`, 'success');
        return { success: true, user };
      }
    } catch (error) {
      // If demo fallback is needed when backend is not reached
      if (error.message.includes('Failed to fetch')) {
        let name = email.split('@')[0];
        if (role === "worker") name = "Rahul Kumar";
        if (role === "admin") name = "Platform Admin";
        const fallbackUser = {
          id: "usr-" + Date.now(),
          name: name.charAt(0).toUpperCase() + name.slice(1),
          email,
          phone: "+91 98765 43210",
          role,
          location: "Delhi NCR",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
        };
        setCurrentUser(fallbackUser);
        return { success: true, user: fallbackUser };
      }
      notify(error.message, 'error');
      throw error;
    }
  };

  const registerUser = async (userData) => {
    try {
      const response = await authAPI.register(userData);
      if (response.success && response.user) {
        const user = {
          id: response.user._id || response.user.id,
          _id: response.user._id || response.user.id,
          name: response.user.name,
          email: response.user.email,
          phone: response.user.phone || '',
          role: response.user.role || 'consumer',
          location: response.user.address || userData.city || 'Delhi NCR',
          avatar: response.user.profileImage || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
        };
        setCurrentUser(user);
        localStorage.setItem('homeease_token', response.token);
        localStorage.setItem('homeease_user', JSON.stringify(user));
        notify(`Account created successfully! Welcome, ${user.name}`, 'success');
        return { success: true, user };
      }
    } catch (error) {
      notify(error.message, 'error');
      throw error;
    }
  };

  const logoutUser = () => {
    localStorage.removeItem('homeease_token');
    localStorage.removeItem('homeease_user');
    setCurrentUser({
      id: null,
      name: "Guest",
      email: "",
      phone: "",
      role: "guest",
      location: "Delhi NCR",
      avatar: ""
    });
    notify('Logged out successfully', 'info');
  };

  // Booking Draft actions
  const setCategoryForBooking = (categorySlugOrObj) => {
    const cat = typeof categorySlugOrObj === 'string'
      ? SERVICE_CATEGORIES.find(c => c.id === categorySlugOrObj) || SERVICE_CATEGORIES[0]
      : categorySlugOrObj;
    setBookingDraft(prev => ({
      ...prev,
      category: cat,
      subServices: [cat.subServices[0]],
      professional: cat.professionals[0] || null
    }));
  };

  const toggleSubService = (subService) => {
    setBookingDraft(prev => {
      const exists = prev.subServices.some(s => s.id === subService.id);
      if (exists) {
        if (prev.subServices.length <= 1) return prev; // keep at least 1
        return { ...prev, subServices: prev.subServices.filter(s => s.id !== subService.id) };
      } else {
        return { ...prev, subServices: [...prev.subServices, subService] };
      }
    });
  };

  const selectProfessional = (pro) => {
    setBookingDraft(prev => ({ ...prev, professional: pro }));
  };

  const updateSchedule = (date, timeSlot) => {
    setBookingDraft(prev => ({ ...prev, date, timeSlot }));
  };

  const updateAddress = (addressData) => {
    setBookingDraft(prev => ({ ...prev, address: { ...prev.address, ...addressData } }));
  };

  const applyPromoCode = (code) => {
    if (code.toUpperCase() === "HOMEEASE50" || code.toUpperCase() === "SAVE50") {
      setBookingDraft(prev => ({ ...prev, promoCode: code.toUpperCase(), discountAmount: 50 }));
      return { success: true, message: "₹50 Promo discount applied!" };
    } else if (code.toUpperCase() === "FIRST100") {
      setBookingDraft(prev => ({ ...prev, promoCode: code.toUpperCase(), discountAmount: 100 }));
      return { success: true, message: "₹100 First Booking discount applied!" };
    }
    return { success: false, message: "Invalid promo code" };
  };

  const removePromoCode = () => {
    setBookingDraft(prev => ({ ...prev, promoCode: null, discountAmount: 0 }));
  };

  // Calculate pricing
  const calculatePricing = () => {
    const subtotal = bookingDraft.subServices.reduce((sum, s) => sum + s.price, 0);
    const platformFee = 29;
    const taxes = Math.round(subtotal * 0.05); // 5% GST
    const discount = bookingDraft.discountAmount || 0;
    const total = Math.max(0, subtotal + platformFee + taxes - discount);
    return { subtotal, platformFee, taxes, discount, total };
  };

  // Confirm booking
  const confirmCurrentBooking = async () => {
    const pricing = calculatePricing();
    const payload = {
      serviceId: bookingDraft.category?.id || 'service',
      serviceName: bookingDraft.category?.title || 'Home Service',
      subServiceName: bookingDraft.subServices.map(s => s.name).join(", "),
      professionalId: bookingDraft.professional ? bookingDraft.professional.id : '',
      professionalName: bookingDraft.professional ? bookingDraft.professional.name : "Assigned Pro",
      professionalAvatar: bookingDraft.professional ? bookingDraft.professional.avatar : "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80",
      professionalRating: bookingDraft.professional ? bookingDraft.professional.rating : 4.9,
      date: bookingDraft.date + ", " + bookingDraft.timeSlot,
      rawDate: new Date().toISOString().split('T')[0],
      timeSlot: bookingDraft.timeSlot,
      address: `${bookingDraft.address.houseNo}, ${bookingDraft.address.area}, ${bookingDraft.address.city}`,
      addressDetails: bookingDraft.address,
      amount: pricing.total,
      paymentMethod: bookingDraft.paymentMethod === "UPI" ? "UPI (Paid)" : (bookingDraft.paymentMethod === "CARD" ? "Card (Paid)" : "Cash on Delivery"),
      instructions: bookingDraft.address.instructions || "Standard doorstep service"
    };

    let newBooking;
    try {
      const response = await bookingsAPI.create(payload);
      if (response.success && response.data) {
        newBooking = response.data;
      }
    } catch (e) {
      console.warn('[Booking Creation API Fallback]:', e.message);
    }

    if (!newBooking) {
      newBooking = {
        id: "HE-" + Math.floor(10000 + Math.random() * 90000),
        bookingId: "HE-" + Math.floor(10000 + Math.random() * 90000),
        ...payload,
        status: "Confirmed",
        bookingOtp: Math.floor(1000 + Math.random() * 9000).toString()
      };
    }

    // Update state
    setBookings(prev => [newBooking, ...prev.filter(b => b.id !== newBooking.id)]);
    
    // Add to worker stream
    const newWorkerJob = {
      id: `JOB-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: newBooking.customerName || currentUser.name || "Customer",
      serviceTitle: newBooking.subServiceName || newBooking.serviceName,
      scheduledTime: newBooking.date,
      distance: "1.5 km away",
      address: newBooking.address,
      amount: newBooking.amount,
      status: "Pending Acceptance",
      customerPhone: currentUser.phone || "+91 98765 43210"
    };
    setWorkerJobs(prev => [newWorkerJob, ...prev]);

    notify(`Booking #${newBooking.bookingId || newBooking.id} Confirmed!`, 'success');
    return newBooking;
  };

  // Notification Toast State
  const [toasts, setToasts] = useState([]);

  const notify = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Booking Actions
  const updateBookingStatus = async (bookingId, newStatus) => {
    setBookings(prev => prev.map(b => (b.id === bookingId || b.bookingId === bookingId) ? { ...b, status: newStatus } : b));
    try {
      await bookingsAPI.updateStatus(bookingId, newStatus);
      notify(`Booking status updated to ${newStatus}`, 'success');
    } catch (e) {
      console.warn('[Update Status Notice]:', e.message);
    }
  };

  const cancelBooking = async (bookingId) => {
    setBookings(prev => prev.map(b => (b.id === bookingId || b.bookingId === bookingId) ? { ...b, status: "Cancelled" } : b));
    try {
      await bookingsAPI.updateStatus(bookingId, 'Cancelled');
      notify('Booking cancelled', 'info');
    } catch (e) {
      console.warn('[Cancel Booking Notice]:', e.message);
    }
  };

  const rescheduleBooking = async (bookingId, newDate, newTime) => {
    setBookings(prev => prev.map(b => (b.id === bookingId || b.bookingId === bookingId) ? {
      ...b,
      date: `${newDate}, ${newTime}`,
      timeSlot: newTime,
      status: "Confirmed"
    } : b));
    try {
      await bookingsAPI.reschedule(bookingId, newDate, newTime);
      notify(`Booking rescheduled to ${newDate} at ${newTime}`, 'success');
    } catch (e) {
      console.warn('[Reschedule Booking Notice]:', e.message);
    }
  };

  const rateBooking = async (bookingId, rating, feedback) => {
    setBookings(prev => prev.map(b => (b.id === bookingId || b.bookingId === bookingId) ? {
      ...b,
      ratingGiven: rating,
      feedbackComment: feedback
    } : b));
    try {
      await bookingsAPI.submitReview(bookingId, rating, feedback);
      notify('Review submitted successfully. Thank you!', 'success');
    } catch (e) {
      console.warn('[Rate Booking Notice]:', e.message);
    }
  };

  // Worker Actions
  const acceptWorkerJob = async (jobId) => {
    setWorkerJobs(prev => prev.map(j => (j.id === jobId || j.jobId === jobId) ? { ...j, status: "Accepted" } : j));
    try {
      await workerAPI.respondToJob(jobId, 'accept');
      notify('Job accepted! Added to your active schedule.', 'success');
    } catch (e) {
      console.warn('[Accept Worker Job Notice]:', e.message);
    }
  };

  const updateWorkerJobStatus = async (jobId, newStatus, beforeProofImage, afterProofImage) => {
    setWorkerJobs(prev => prev.map(j => (j.id === jobId || j.jobId === jobId) ? {
      ...j,
      status: newStatus,
      ...(beforeProofImage && { beforeProofImage }),
      ...(afterProofImage && { afterProofImage })
    } : j));
    try {
      await workerAPI.updateJobStatus(jobId, { status: newStatus, beforeProofImage, afterProofImage });
      notify(`Job status updated to ${newStatus}`, 'success');
    } catch (e) {
      console.warn('[Worker Job Status Notice]:', e.message);
    }
  };

  // Admin Actions
  const approveWorkerVerification = (id) => {
    setVerificationQueue(prev => prev.map(v => v.id === id ? { ...v, status: "Approved" } : v));
  };

  const rejectWorkerVerification = (id) => {
    setVerificationQueue(prev => prev.map(v => v.id === id ? { ...v, status: "Rejected" } : v));
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        switchRole,
        loginUser,
        registerUser,
        logoutUser,
        bookingDraft,
        setBookingDraft,
        setCategoryForBooking,
        toggleSubService,
        selectProfessional,
        updateSchedule,
        updateAddress,
        applyPromoCode,
        removePromoCode,
        calculatePricing,
        confirmCurrentBooking,
        bookings,
        updateBookingStatus,
        cancelBooking,
        rescheduleBooking,
        rateBooking,
        workerJobs,
        workerOnline,
        setWorkerOnline,
        acceptWorkerJob,
        updateWorkerJobStatus,
        verificationQueue,
        approveWorkerVerification,
        rejectWorkerVerification,
        notify,
        categories: SERVICE_CATEGORIES
      }}
    >
      {children}

      {/* Global Toast Container */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-center gap-3 p-4 rounded-2xl shadow-xl border text-xs font-bold animate-in slide-in-from-bottom-4 transition-all duration-300 ${
              toast.type === 'success'
                ? 'bg-emerald-950 text-emerald-100 border-emerald-800'
                : toast.type === 'error'
                ? 'bg-rose-950 text-rose-100 border-rose-800'
                : 'bg-gray-900 text-white border-gray-700'
            }`}
          >
            <span className={`material-symbols-outlined text-lg shrink-0 ${
              toast.type === 'success'
                ? 'text-emerald-400'
                : toast.type === 'error'
                ? 'text-rose-400'
                : 'text-primary-fixed-dim'
            }`}>
              {toast.type === 'success' ? 'check_circle' : toast.type === 'error' ? 'error' : 'info'}
            </span>
            <span className="flex-1 leading-snug">{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-lg text-gray-400 hover:text-white"
            >
              <span className="material-symbols-outlined text-sm">close</span>
            </button>
          </div>
        ))}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}

