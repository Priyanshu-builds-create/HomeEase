import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout';

// Consumer & Marketing Pages
import HomePage from './pages/HomePage';
import RoleSelectPage from './pages/RoleSelectPage';
import LoginPage from './pages/LoginPage';
import ConsumerRegisterPage from './pages/ConsumerRegisterPage';
import WorkerRegisterPage from './pages/WorkerRegisterPage';
import ServiceCategoryPage from './pages/ServiceCategoryPage';
import WorkerProfilePage from './pages/WorkerProfilePage';
import BookingDetailsPage from './pages/BookingDetailsPage';
import CheckoutPage from './pages/CheckoutPage';
import ConsumerDashboardPage from './pages/ConsumerDashboardPage';

// Worker Pages
import WorkerDashboardPage from './pages/WorkerDashboardPage';
import WorkerRequestsPage from './pages/WorkerRequestsPage';
import WorkerSchedulePage from './pages/WorkerSchedulePage';
import WorkerEarningsPage from './pages/WorkerEarningsPage';
import WorkerProfileManagePage from './pages/WorkerProfileManagePage';

// Admin Pages
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminServicesPage from './pages/AdminServicesPage';
import AdminBookingsPage from './pages/AdminBookingsPage';
import AdminUsersPage from './pages/AdminUsersPage';
import AdminReportsPage from './pages/AdminReportsPage';
import AdminVerificationsPage from './pages/AdminVerificationsPage';

// Common / Error Pages
import NotFoundPage from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        {/* Public & Consumer Routes (Wrapped with Global Navbar + Footer) */}
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/role-select" element={<Layout><RoleSelectPage /></Layout>} />
        <Route path="/login" element={<Layout><LoginPage /></Layout>} />
        <Route path="/register/consumer" element={<Layout><ConsumerRegisterPage /></Layout>} />
        <Route path="/register/worker" element={<Layout><WorkerRegisterPage /></Layout>} />

        {/* Service Category & Worker Discovery Routes */}
        <Route path="/services" element={<Layout><ServiceCategoryPage /></Layout>} />
        <Route path="/services/:category" element={<Layout><ServiceCategoryPage /></Layout>} />
        <Route path="/workers/:workerId" element={<Layout><WorkerProfilePage /></Layout>} />

        {/* Booking & Checkout Funnel Routes */}
        <Route path="/book/:category?" element={<Layout><BookingDetailsPage /></Layout>} />
        <Route path="/checkout" element={<Layout><CheckoutPage /></Layout>} />
        <Route path="/bookings" element={<Layout><ConsumerDashboardPage /></Layout>} />
        <Route path="/dashboard/bookings" element={<Layout><ConsumerDashboardPage /></Layout>} />

        {/* Worker Portal Routes */}
        <Route path="/worker/dashboard" element={<WorkerDashboardPage />} />
        <Route path="/worker/requests" element={<WorkerRequestsPage />} />
        <Route path="/worker/schedule" element={<WorkerSchedulePage />} />
        <Route path="/worker/earnings" element={<WorkerEarningsPage />} />
        <Route path="/worker/profile" element={<WorkerProfileManagePage />} />

        {/* Admin Portal Routes */}
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="/admin/services" element={<AdminServicesPage />} />
        <Route path="/admin/bookings" element={<AdminBookingsPage />} />
        <Route path="/admin/users" element={<AdminUsersPage />} />
        <Route path="/admin/reports" element={<AdminReportsPage />} />
        <Route path="/admin/verifications" element={<AdminVerificationsPage />} />

        {/* 404 Fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

