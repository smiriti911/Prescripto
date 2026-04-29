import React, { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import Layout from "../layout/Layout";
import ProtectedRoute from "../Routes/ProtectedRoute";
import MyAccount from "../dashboard/user-account/MyAccount";
import DoctorProfile from "../dashboard/doctor-account/DoctorProfile";
import DoctorDashboard from "../dashboard/doctor-account/DoctorDashboard";

// Lazy loaded pages
const Home = lazy(() => import("../pages/Home"));
const Contact = lazy(() => import("../pages/Contact"));
const Services = lazy(() => import("../pages/Services"));
const Login = lazy(() => import("../pages/Login"));
const SignUp = lazy(() => import("../pages/SignUp"));
const Doctors = lazy(() => import("../pages/Doctors/Doctors"));
const DoctorsDetails = lazy(() => import("../pages/Doctors/DoctorsDetails"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "contact", element: <Contact /> },
      { path: "services", element: <Services /> },
      { path: "login", element: <Login /> },
      { path: "sign-up", element: <SignUp /> },
      { path: "doctors", element: <Doctors /> },
      { path: "doctors/:id", element: <DoctorsDetails /> },
      { path: "profile", element: <ProtectedRoute allowedRoles={["patient"]}><MyAccount /> </ProtectedRoute> },
      {
  path: "doctor/profile",
  element: (
    <ProtectedRoute allowedRoles={["doctor"]}>
      <DoctorProfile />
    </ProtectedRoute>
  ),

  
},

{
  path: "doctor/dashboard",
  element: (
    <ProtectedRoute allowedRoles={["doctor"]}>
      <DoctorDashboard/>
    </ProtectedRoute>
  ),

  
},


    ],
  },
]);

export default router;
