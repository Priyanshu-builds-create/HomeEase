const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Universal fetch wrapper with Authorization header injection
 */
export async function fetchWithAuth(endpoint, options = {}) {
  const token = localStorage.getItem('homeease_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || 'Something went wrong. Please try again.');
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

/**
 * Authentication API Service
 */
export const authAPI = {
  register: async (userData) => {
    return fetchWithAuth('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    });
  },

  login: async (credentials) => {
    return fetchWithAuth('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    });
  },

  getMe: async () => {
    return fetchWithAuth('/auth/me', {
      method: 'GET'
    });
  }
};

/**
 * Service Catalog API Service
 */
export const servicesAPI = {
  getAll: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    return fetchWithAuth(`/services${query ? `?${query}` : ''}`, {
      method: 'GET'
    });
  },

  getById: async (id) => {
    return fetchWithAuth(`/services/${id}`, {
      method: 'GET'
    });
  }
};

/**
 * Bookings API Service
 */
export const bookingsAPI = {
  create: async (bookingData) => {
    return fetchWithAuth('/bookings', {
      method: 'POST',
      body: JSON.stringify(bookingData)
    });
  },

  getMyBookings: async () => {
    return fetchWithAuth('/bookings/my', {
      method: 'GET'
    });
  },

  getById: async (id) => {
    return fetchWithAuth(`/bookings/${id}`, {
      method: 'GET'
    });
  },

  updateStatus: async (id, status) => {
    return fetchWithAuth(`/bookings/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
  },

  reschedule: async (id, date, timeSlot) => {
    return fetchWithAuth(`/bookings/${id}/reschedule`, {
      method: 'PATCH',
      body: JSON.stringify({ date, timeSlot })
    });
  },

  submitReview: async (id, rating, feedback) => {
    return fetchWithAuth(`/bookings/${id}/review`, {
      method: 'POST',
      body: JSON.stringify({ rating, feedback })
    });
  },

  uploadProof: async (id, beforeImage, afterImage) => {
    return fetchWithAuth(`/bookings/${id}/proof`, {
      method: 'PATCH',
      body: JSON.stringify({ beforeImage, afterImage })
    });
  }
};

/**
 * Worker API Service
 */
export const workerAPI = {
  getJobs: async () => {
    return fetchWithAuth('/workers/jobs', {
      method: 'GET'
    });
  },

  respondToJob: async (id, action) => {
    return fetchWithAuth(`/workers/jobs/${id}/respond`, {
      method: 'PATCH',
      body: JSON.stringify({ action })
    });
  },

  updateJobStatus: async (id, statusData) => {
    return fetchWithAuth(`/workers/jobs/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify(statusData)
    });
  }
};

/**
 * Admin API Service
 */
export const adminAPI = {
  getStats: async () => {
    return fetchWithAuth('/admin/stats', {
      method: 'GET'
    });
  },

  getUsers: async () => {
    return fetchWithAuth('/admin/users', {
      method: 'GET'
    });
  },

  getBookings: async (status = 'All') => {
    const query = status && status !== 'All' ? `?status=${encodeURIComponent(status)}` : '';
    return fetchWithAuth(`/admin/bookings${query}`, {
      method: 'GET'
    });
  },

  getVerifications: async () => {
    return fetchWithAuth('/admin/verifications', {
      method: 'GET'
    });
  },

  updateVerification: async (id, status) => {
    return fetchWithAuth(`/admin/verifications/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });
  }
};

/**
 * HomeEase AI Assistant API Service
 */
export const aiAPI = {
  sendMessage: async (message, context = {}) => {
    return fetchWithAuth('/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ message, context })
    });
  }
};

