// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import React, { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router';
import Loadable from '../layouts/full/shared/loadable/Loadable';
import ProtectedRoute from '../components/ProtectedRoute';
import VendorLayout from '../layouts/vendor/VendorLayout';

/* ***Layouts**** */
const FullLayout = Loadable(lazy(() => import('../layouts/full/FullLayout')));
const BlankLayout = Loadable(lazy(() => import('../layouts/blank/BlankLayout')));

/* ****Auth Pages***** */
const Login = Loadable(lazy(() => import('../views/auth/Login')));
const Register = Loadable(lazy(() => import('../views/auth/Register')));

/* ****Dashboard Pages***** */
const Dashboard = Loadable(lazy(() => import('../views/dashboard/Dashboard')));
const ClientsList = Loadable(lazy(() => import('../views/dashboard/clients/ClientsList')));
const PackagesList = Loadable(lazy(() => import('../views/dashboard/packages/PackagesList')));
const Calendar = Loadable(lazy(() => import('../views/dashboard/calendar/Calendar')));
const MoreFeatures = Loadable(lazy(() => import('../views/dashboard/more/MoreFeatures')));
const SamplePage = Loadable(lazy(() => import('../views/sample-page/SamplePage')));

/* ****Public Pages***** */
const BookingPortal = Loadable(lazy(() => import('../views/public/BookingPortal')));

/* ****Admin Pages***** */
const AdminLayout = Loadable(lazy(() => import('../layouts/admin/AdminLayout')));
const AdminDashboard = Loadable(lazy(() => import('../views/admin/AdminDashboard')));
const VendorManagement = Loadable(lazy(() => import('../views/admin/VendorManagement')));

const Error = Loadable(lazy(() => import('../views/authentication/Error')));

const Router = [
  {
    path: '/',
    element: <Navigate to="/dashboard" />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/register',
    element: <Register />,
  },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <VendorLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: '/', element: <Navigate to="/dashboard/home" /> },
      { path: '/home', element: <Dashboard /> },
      { path: '/clients', element: <ClientsList /> },
      { path: '/packages', element: <PackagesList /> },
      { path: '/calendar', element: <Calendar /> },
      { path: '/more', element: <MoreFeatures /> },
      { path: '/settings', element: <SamplePage /> },
      { path: '*', element: <Navigate to="/dashboard/home" /> },
    ],
  },
  {
    path: '/public',
    children: [
      { path: '/booking', element: <BookingPortal /> },
      { path: '*', element: <Navigate to="/public/booking" /> },
    ],
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: '/', element: <Navigate to="/admin/dashboard" /> },
      { path: '/dashboard', element: <AdminDashboard /> },
      { path: '/vendors', element: <VendorManagement /> },
      { path: '/analytics', element: <SamplePage /> },
      { path: '/subscriptions', element: <SamplePage /> },
      { path: '/settings', element: <SamplePage /> },
      { path: '*', element: <Navigate to="/admin/dashboard" /> },
    ],
  },
  {
    path: '*',
    element: <Error />,
  },
];

const router = createBrowserRouter(Router);
export default router;
