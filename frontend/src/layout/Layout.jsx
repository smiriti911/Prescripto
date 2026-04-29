import React from "react";
import { Outlet } from "react-router-dom";

import Footer from "../components/Footer";
import Navbar from "../components/NavBar";

const Layout = () => {
  return (
    <div className="bg-lime-50 min-h-screen" >      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
