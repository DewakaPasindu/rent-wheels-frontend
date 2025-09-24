import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import VehicleListingPage from './pages/vehicles/VehicleListingPage';
import VehicleRegistrationPage from './pages/vehicles/VehicleRegistrationPage';
import VehicleBookingPage from './pages/vehicles/VehicleBookingPage';
import DriverListingPage from './pages/drivers/DriverListingPage';
import DriverRegistrationPage from './pages/drivers/DriverRegistrationPage';
import DriverBookingPage from './pages/drivers/DriverBookingPage';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import AdminLogin from './pages/auth/AdminLogin';
import AdminRegister from './pages/auth/AdminRegister';
import AdminForgotPassword from './pages/auth/AdminForgotPassword';
import UserProfile from './pages/UserProfile';
import Contact from './pages/Contact';
import About from './pages/About';
import AdminLayout from './pages/admin/Layout';
import Dashboard from './pages/admin/Dashboard';
import VehicleApprovals from './pages/admin/VehicleApprovals';
import DriverApprovals from './pages/admin/DriverApprovals';
import RejectedItems from './pages/admin/RejectedItems';
import ReviewManagement from './pages/admin/ReviewManagement';
import AdminProfile from './pages/admin/AdminProfile';
import BookingApprovals from './pages/admin/BookingApprovals';
import BookingManagement from './pages/booking/BookingManagement';
import UserBookingDashboard from './pages/booking/UserBookingDashboard';
import DriverAvailability from './pages/DriverAvailability';
import AdminManagement from './pages/admin/AdminManagement';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/vehicles" element={<VehicleListingPage />} />
              <Route path="/vehicles/register" element={<VehicleRegistrationPage />} />
              <Route path="/vehicles/book/:id" element={<VehicleBookingPage />} />
              <Route path="/drivers" element={<DriverListingPage />} />
              <Route path="/drivers/register" element={<DriverRegistrationPage />} />
              <Route path="/drivers/book/:id" element={<DriverBookingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin/register" element={<AdminRegister />} />
              <Route path="/admin/forgot-password" element={<AdminForgotPassword />} />
              <Route path="/profile" element={<UserProfile />} />
              <Route path="/bookings" element={<UserBookingDashboard />} />
              <Route path="/availability" element={<DriverAvailability />} />
              <Route path="/admin" element={<AdminLayout />}>
                <Route path="dashboard" element={<Dashboard />} />
                <Route path="vehicle-approvals" element={<VehicleApprovals />} />
                <Route path="driver-approvals" element={<DriverApprovals />} />
                <Route path="booking-approvals" element={<BookingApprovals />} />
                <Route path="booking-management" element={<BookingManagement />} />
                <Route path="reviews" element={<ReviewManagement />} />
                <Route path="rejected" element={<RejectedItems />} />
                <Route path="profile" element={<AdminProfile />} />
                <Route path="admin-management" element={<AdminManagement />} />
              </Route>
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;