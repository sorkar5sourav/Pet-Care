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
        {/* <div className="h-[90vh] w-screen"></div> */}
        <Outlet />
      </RouteLoader>
      <Footer />
    </div>
  );
};

export default HomeLayout;
