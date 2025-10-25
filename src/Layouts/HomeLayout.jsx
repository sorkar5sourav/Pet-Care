import React from "react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import RouteLoader from "../Components/Routeloader";
import { Outlet } from "react-router";
import SpringLoader from "../Components/SpringLoader";

const HomeLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <SpringLoader targetPercent={100}>
        <Outlet />
      </SpringLoader>
      <Footer />
    </div>
  );
};

export default HomeLayout;
