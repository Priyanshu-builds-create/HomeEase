// Automated End-to-End System Test Script for HomeEase
const API = 'http://localhost:5000/api';

async function request(url, options = {}) {
  const res = await fetch(`${API}${url}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, ok: res.ok, data };
}

async function runAudit() {
  console.log('====================================================');
  console.log('🏁 STARTING HOMEEASE FULL END-TO-END AUDIT & TESTS');
  console.log('====================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition, name) {
    if (condition) {
      console.log(`  ✅ [PASS] ${name}`);
      passed++;
    } else {
      console.error(`  ❌ [FAIL] ${name}`);
      failed++;
    }
  }

  // TEST 1: Health Check
  console.log('--- STEP 1: API Health Check ---');
  const health = await request('/health');
  assert(health.ok && health.data.success, 'Health check responds 200 OK');

  // TEST 2: Consumer Registration & Login
  console.log('\n--- STEP 2: Consumer Auth Flow ---');
  const testEmail = `test_consumer_${Date.now()}@example.com`;
  const regRes = await request('/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      name: 'Rohan Verma',
      email: testEmail,
      password: 'password123',
      phone: '+91 98765 00000',
      role: 'consumer',
      address: 'Tower A, Sector 62, Noida'
    })
  });
  assert(regRes.ok && regRes.data.token, 'Consumer registration creates user & returns JWT token');
  const consumerToken = regRes.data.token;

  const loginRes = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: testEmail,
      password: 'password123'
    })
  });
  assert(loginRes.ok && loginRes.data.user.role === 'consumer', 'Consumer login authenticates & verifies role');

  const meRes = await request('/auth/me', {
    headers: { Authorization: `Bearer ${consumerToken}` }
  });
  assert(meRes.ok && meRes.data.user.name === 'Rohan Verma', 'Protected /auth/me returns authenticated profile');

  // TEST 3: Service Catalog & Search
  console.log('\n--- STEP 3: Service Catalog & Search ---');
  const servicesRes = await request('/services');
  assert(servicesRes.ok && servicesRes.data.data.length >= 4, `Catalog returns ${servicesRes.data.data?.length} active services`);

  const searchRes = await request('/services?search=fan');
  assert(searchRes.ok && searchRes.data.data.length > 0, 'Service search by keyword works');

  const singleServiceRes = await request('/services/electrician');
  assert(singleServiceRes.ok && singleServiceRes.data.data.subServices.length > 0, 'Get service details by ID works');

  // TEST 4: Booking Creation & Tracking
  console.log('\n--- STEP 4: Booking Creation Flow ---');
  const bookingData = {
    serviceId: 'electrician',
    serviceName: 'Electrician Services',
    subServiceName: 'Fan & Light Repair/Install',
    professionalId: 'elec-1',
    professionalName: 'Vikram Sharma',
    professionalAvatar: 'https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=150&auto=format&fit=crop&q=80',
    professionalRating: 4.9,
    date: 'Tomorrow, 10:00 AM',
    timeSlot: '10:00 AM',
    address: 'Flat 402, Sunshine Heights, Sector 62, Noida',
    amount: 349,
    paymentMethod: 'UPI (Paid)',
    instructions: 'Ring bell on arrival'
  };

  const bookingRes = await request('/bookings', {
    method: 'POST',
    headers: { Authorization: `Bearer ${consumerToken}` },
    body: JSON.stringify(bookingData)
  });
  assert(bookingRes.ok && bookingRes.data.data.bookingId, `Booking created successfully with ID: ${bookingRes.data.data?.bookingId}`);
  const createdBooking = bookingRes.data.data;
  assert(createdBooking.bookingOtp && createdBooking.bookingOtp.length === 4, `Security PIN/OTP generated: ${createdBooking.bookingOtp}`);

  // Fetch Booking Details
  const getBookingRes = await request(`/bookings/${createdBooking.bookingId}`);
  assert(getBookingRes.ok && getBookingRes.data.data.status === 'Confirmed', 'Booking details fetched & status is Confirmed');

  // TEST 5: Worker Job Lifecycle Flow
  console.log('\n--- STEP 5: Worker Flow & Status Lifecycle ---');
  const workerJobsRes = await request('/workers/jobs');
  assert(workerJobsRes.ok && workerJobsRes.data.data.length > 0, `Worker job queue contains ${workerJobsRes.data.data?.length} jobs`);
  
  // Find linked job
  const linkedJob = workerJobsRes.data.data.find(j => j.customerName === createdBooking.customerName) || workerJobsRes.data.data[0];
  
  // 5a. Accept Job
  const acceptRes = await request(`/workers/jobs/${linkedJob.id || linkedJob._id}/respond`, {
    method: 'PATCH',
    body: JSON.stringify({ action: 'accept' })
  });
  assert(acceptRes.ok && acceptRes.data.data.status === 'Accepted', 'Worker accepted job request');

  // 5b. Worker On The Way
  const onTheWayRes = await request(`/workers/jobs/${linkedJob.id || linkedJob._id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status: 'On The Way' })
  });
  assert(onTheWayRes.ok && onTheWayRes.data.data.status === 'On The Way', 'Worker updated status to On The Way');

  // 5c. Worker Arrived
  const arrivedRes = await request(`/workers/jobs/${linkedJob.id || linkedJob._id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status: 'Arrived' })
  });
  assert(arrivedRes.ok && arrivedRes.data.data.status === 'Arrived', 'Worker updated status to Arrived');

  // 5d. Service Started
  const startedRes = await request(`/workers/jobs/${linkedJob.id || linkedJob._id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status: 'Service Started' })
  });
  assert(startedRes.ok && startedRes.data.data.status === 'Service Started', 'Worker started service (Service Started)');

  // 5e. Service Completed
  const completeRes = await request(`/workers/jobs/${linkedJob.id || linkedJob._id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ status: 'Completed' })
  });
  assert(completeRes.ok && completeRes.data.data.status === 'Completed', 'Worker completed service (Completed)');

  // Check sync on Customer Booking
  const syncedBooking = await request(`/bookings/${createdBooking.bookingId}`);
  assert(syncedBooking.ok && syncedBooking.data.data.status === 'Completed', 'Status synchronized to customer booking in MongoDB');

  // TEST 6: Review & Feedback
  console.log('\n--- STEP 6: Customer Review & Feedback Flow ---');
  const reviewRes = await request(`/bookings/${createdBooking.bookingId}/review`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${consumerToken}` },
    body: JSON.stringify({
      rating: 5,
      feedback: 'Excellent work! Quick, polite, and fixed the wiring neatly.'
    })
  });
  assert(reviewRes.ok && reviewRes.data.data.ratingGiven === 5, 'Rating and review submitted and saved in MongoDB');

  // TEST 7: Admin Flow
  console.log('\n--- STEP 7: Admin Management Flow ---');
  const statsRes = await request('/admin/stats');
  assert(statsRes.ok && statsRes.data.data.totalGMV, `Admin stats live: GMV ${statsRes.data.data?.totalGMV}, CSAT ${statsRes.data.data?.csat}`);

  const adminUsersRes = await request('/admin/users');
  assert(adminUsersRes.ok && adminUsersRes.data.data.length > 0, `Admin users directory returns ${adminUsersRes.data.data?.length} registered users`);

  const adminBookingsRes = await request('/admin/bookings');
  assert(adminBookingsRes.ok && adminBookingsRes.data.data.length > 0, `Admin bookings monitor returns ${adminBookingsRes.data.data?.length} bookings`);

  const verificationsRes = await request('/admin/verifications');
  assert(verificationsRes.ok && verificationsRes.data.data.length > 0, 'Admin verification queue returns partner applications');

  const approveVerifRes = await request('/admin/verifications/VER-901', {
    method: 'PATCH',
    body: JSON.stringify({ status: 'Approved' })
  });
  assert(approveVerifRes.ok && approveVerifRes.data.data.status === 'Approved', 'Admin approved partner verification');

  // TEST 8: Security & Auth Edge Cases
  console.log('\n--- STEP 8: Security Verification ---');
  const unauthRes = await request('/auth/me');
  assert(unauthRes.status === 401, 'Unauthorized request without token is rejected with 401');

  const invalidLoginRes = await request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: testEmail, password: 'wrongpassword' })
  });
  assert(invalidLoginRes.status === 401, 'Invalid password rejected with 401');

  // TEST 9: HomeEase AI Assistant Tests
  console.log('\n--- STEP 9: HomeEase AI Assistant Integration Tests ---');
  
  // 9a. Hinglish Problem Understanding (AC cooling issue)
  const aiAcRes = await request('/ai/chat', {
    method: 'POST',
    body: JSON.stringify({ message: 'Mere AC me cooling nahi ho rahi' })
  });
  assert(aiAcRes.ok && aiAcRes.data.intent === 'RECOMMEND_SERVICE' && aiAcRes.data.serviceCard?.id === 'electrician', 'AI understands Hinglish AC problem & recommends Electrician/Appliance service');
  assert(aiAcRes.data.workers && aiAcRes.data.workers.length > 0, 'AI includes top verified workers in recommendation');

  // 9b. Hindi/Hinglish Plumbing Leak Problem
  const aiPlumbRes = await request('/ai/chat', {
    method: 'POST',
    body: JSON.stringify({ message: 'Bathroom ka pipe leak ho raha hai' })
  });
  assert(aiPlumbRes.ok && aiPlumbRes.data.intent === 'RECOMMEND_SERVICE' && aiPlumbRes.data.serviceCard?.id === 'plumbing', 'AI understands pipe leakage & recommends Plumbing service');

  // 9c. Cleaning Service Discovery
  const aiCleanRes = await request('/ai/chat', {
    method: 'POST',
    body: JSON.stringify({ message: 'Mujhe kal cleaning service chahiye' })
  });
  assert(aiCleanRes.ok && aiCleanRes.data.intent === 'RECOMMEND_SERVICE' && aiCleanRes.data.serviceCard?.id === 'cleaning', 'AI understands cleaning request & recommends Deep Cleaning');

  // 9d. Live Booking Tracking Query
  const aiTrackRes = await request('/ai/chat', {
    method: 'POST',
    headers: { Authorization: `Bearer ${consumerToken}` },
    body: JSON.stringify({ message: 'Mera worker kaha hai?' })
  });
  assert(aiTrackRes.ok && aiTrackRes.data.intent === 'TRACK_BOOKING' && aiTrackRes.data.trackingCard?.status, `AI retrieves actual live booking tracking (Status: ${aiTrackRes.data.trackingCard?.status})`);

  // 9e. Emergency Service Detection
  const aiEmergencyRes = await request('/ai/chat', {
    method: 'POST',
    body: JSON.stringify({ message: 'Emergency plumber chahiye, pipe burst ho gaya hai' })
  });
  assert(aiEmergencyRes.ok && aiEmergencyRes.data.intent === 'EMERGENCY' && aiEmergencyRes.data.emergencyCard?.eta, 'AI detects emergency situation & provides Express Dispatch option');

  // 9f. Strict Constraint Validation: No direct cancellation via AI
  const aiCancelRes = await request('/ai/chat', {
    method: 'POST',
    body: JSON.stringify({ message: 'Cancel my booking' })
  });
  assert(aiCancelRes.ok && aiCancelRes.data.intent === 'MANAGEMENT_REDIRECT', 'AI enforces constraint and redirects booking management to My Bookings');

  // 9g. Strict Constraint Validation: No direct complaints/tickets via AI
  const aiComplaintRes = await request('/ai/chat', {
    method: 'POST',
    body: JSON.stringify({ message: 'I want to file a complaint' })
  });
  assert(aiComplaintRes.ok && aiComplaintRes.data.intent === 'SUPPORT_REDIRECT', 'AI enforces constraint and redirects complaints to customer rating/support');

  console.log('\n====================================================');
  console.log(`📊 AUDIT SUMMARY: ${passed} PASSED, ${failed} FAILED`);
  console.log('====================================================');

  if (failed === 0) {
    console.log('🎉 ALL HOME EASE END-TO-END & AI FLOWS OPERATIONAL & VERIFIED!');
  }
}

runAudit();
