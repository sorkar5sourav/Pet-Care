import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import RouteLoader from "../Components/Routeloader";
import { Outlet } from "react-router";

const HomeLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <RouteLoader>
        <Outlet />
      </RouteLoader>
      <Footer />
    </div>
  );
};

export default HomeLayout;
