import React from "react";
import { Outlet } from "react-router";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import RouteLoader from "../Components/Routeloader";

const AuthLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-auth-img">
      <Navbar />
      <RouteLoader>
        <Outlet />
      </RouteLoader>
      <Footer />
    </div>
  );
};

export default AuthLayout;
