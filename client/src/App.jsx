import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";

import DonorOverview from "./pages/Donor/DonorOverview";
import DonorProfile from "./pages/Donor/DonorProfile";
import DonorRequests from "./pages/Donor/DonorRequests";
import DonorNotifications from "./pages/Donor/DonorNotifications";

import HospitalOverview from "./pages/Hospital/HospitalOverview";
import HospitalBloodRequests from "./pages/Hospital/HospitalBloodRequests";
import HospitalOrganRequests from "./pages/Hospital/HospitalOrganRequests";
import HospitalHistory from "./pages/Hospital/HospitalHistory";
import HospitalDonors from "./pages/Hospital/HospitalDonors";

import AdminOverview from "./pages/Admin/AdminOverview";
import AdminUsers from "./pages/Admin/AdminUsers";
import AdminRequests from "./pages/Admin/AdminRequests";
import AdminReports from "./pages/Admin/AdminReports";
import AdminNotifications from "./pages/Admin/AdminNotifications";

import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Donor */}
      <Route
        path="/donor"
        element={
          <ProtectedRoute allowedRoles={["donor"]}>
            <DonorOverview />
          </ProtectedRoute>
        }
      />
      <Route
        path="/donor/profile"
        element={
          <ProtectedRoute allowedRoles={["donor"]}>
            <DonorProfile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/donor/requests"
        element={
          <ProtectedRoute allowedRoles={["donor"]}>
            <DonorRequests />
          </ProtectedRoute>
        }
      />
      <Route
        path="/donor/notifications"
        element={
          <ProtectedRoute allowedRoles={["donor"]}>
            <DonorNotifications />
          </ProtectedRoute>
        }
      />

      {/* Hospital */}
      <Route
        path="/hospital"
        element={
          <ProtectedRoute allowedRoles={["hospital"]}>
            <HospitalOverview />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hospital/blood-requests"
        element={
          <ProtectedRoute allowedRoles={["hospital"]}>
            <HospitalBloodRequests />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hospital/organ-requests"
        element={
          <ProtectedRoute allowedRoles={["hospital"]}>
            <HospitalOrganRequests />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hospital/history"
        element={
          <ProtectedRoute allowedRoles={["hospital"]}>
            <HospitalHistory />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hospital/donors"
        element={
          <ProtectedRoute allowedRoles={["hospital"]}>
            <HospitalDonors />
          </ProtectedRoute>
        }
      />

      {/* Admin */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminOverview />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/users"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminUsers />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/requests"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminRequests />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/reports"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminReports />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/notifications"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminNotifications />
          </ProtectedRoute>
        }
      />

      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default App;
