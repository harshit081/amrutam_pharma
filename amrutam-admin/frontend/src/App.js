import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import IngredientsList from './pages/IngredientsList';
import AddIngredient from './pages/AddIngredient';
import EditIngredient from './pages/EditIngredient';
import Login from './pages/Login';
import Signup from './pages/Signup';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/login" replace />;
};

// Public Route Component (redirect to dashboard if already logged in)
const PublicRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  return token ? <Navigate to="/dashboard" replace /> : children;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        } />
        <Route path="/signup" element={
          <PublicRoute>
            <Signup />
          </PublicRoute>
        } />

        {/* Protected Routes */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/ingredients" element={
          <ProtectedRoute>
            <Layout>
              <IngredientsList />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/ingredients/list" element={
          <ProtectedRoute>
            <Layout>
              <IngredientsList />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/ingredients/add" element={
          <ProtectedRoute>
            <Layout>
              <AddIngredient />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/ingredients/edit/:id" element={
          <ProtectedRoute>
            <Layout>
              <EditIngredient />
            </Layout>
          </ProtectedRoute>
        } />
        
        {/* Placeholder routes for other pages */}
        <Route path="/doctors" element={
          <ProtectedRoute>
            <Layout>
              <PlaceholderPage title="Doctors" />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/patients" element={
          <ProtectedRoute>
            <Layout>
              <PlaceholderPage title="Patients" />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/appointments" element={
          <ProtectedRoute>
            <Layout>
              <PlaceholderPage title="Appointments" />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/specialties" element={
          <ProtectedRoute>
            <Layout>
              <PlaceholderPage title="Specialties" />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/coupons" element={
          <ProtectedRoute>
            <Layout>
              <PlaceholderPage title="Coupons" />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/concerns" element={
          <ProtectedRoute>
            <Layout>
              <PlaceholderPage title="Concerns" />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/referral" element={
          <ProtectedRoute>
            <Layout>
              <PlaceholderPage title="Referral" />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/customization" element={
          <ProtectedRoute>
            <Layout>
              <PlaceholderPage title="Customization" />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/wallet" element={
          <ProtectedRoute>
            <Layout>
              <PlaceholderPage title="Wallet" />
            </Layout>
          </ProtectedRoute>
        } />
        <Route path="/refund" element={
          <ProtectedRoute>
            <Layout>
              <PlaceholderPage title="Refund" />
            </Layout>
          </ProtectedRoute>
        } />
      </Routes>
    </Router>
  );
}

// Placeholder component for unimplemented pages
const PlaceholderPage = ({ title }) => {
  return (
    <div className="text-center py-12">
      <h1 className="text-3xl font-bold text-paynes-gray mb-4">{title}</h1>
      <p className="text-light-gray">This page is not yet implemented.</p>
    </div>
  );
};

export default App;
