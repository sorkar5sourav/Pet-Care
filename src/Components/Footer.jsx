import React from "react";
import MyContainer from "./MyContainer";
import { NavLink } from "react-router";

const Footer = () => {
  return (
    <div className="bg-neutral text-neutral-content">
      <MyContainer className="footer sm:footer-horizontal p-10 md:px-0 lg:p-10">
        <div className="flex flex-col md:flex-row md:items-center">
          <img
            className="h-15 lg:h-25"
            src="https://i.ibb.co.com/G3fQnnZC/Gemini-Generated-Image.png"
            alt=""
          />
          <div className="">
            {" "}
            <p className="">Got Question? Call us 24/7</p>
            <a href="tel:+8801713267313" className="">
              +8801713267313
            </a>
            <p className="">
              {" "}
              3rd Floor, Bashundara R/A Road, <br /> Opposite of Jamuna Future
              Park Pocket Gate.
            </p>
            <div className="">
              <a href="https://www.facebook.com/bdpetcare" className=""></a>
            </div>
          </div>
        </div>

        <nav>
          <h6 className="footer-title">Our Services</h6>
          <a className="link link-hover">Pet Products</a>
          <a className="link link-hover">Veterinary Services</a>
          <a className="link link-hover">Cat Fostering</a>
        </nav>
        <nav>
          <h6 className="footer-title">My Account</h6>
          <a className="link link-hover">Privacy & Policy</a>
          <NavLink to={"/auth/login"} className="link link-hover">
            Log In
          </NavLink>
          <NavLink to={"/auth/signup"} className="link link-hover">
            Sign Up
          </NavLink>
        </nav>
        <nav>
          <h6 className="footer-title">Customer Service</h6>
          <a className="link link-hover">Shipping</a>
          <a className="link link-hover">Support Center</a>
          <a className="link link-hover">Term and Conditions</a>
        </nav>
      </MyContainer>
    </div>
  );
};

export default Footer;
