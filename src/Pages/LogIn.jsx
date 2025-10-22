import React from "react";
import { Link } from "react-router";

const LogIn = () => {
  return (
    <div className="flex justify-center items-center p-4 min-h-screen relative bg-amber-200">
      <Link to={"/"} className="text-3xl absolute top-4 right-4 text-red-700">
        X
      </Link>
      <div className="card bg-base-100 w-full max-w-lg shrink-0 shadow-2xl">
        <h2 className="text-3xl font-bold text-center my-8">
          LogIn Your Account
        </h2>

        <div className="card-body">
          <div className="border border-gray-200 w-full mb-5"></div>
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input type="email" className="input w-full" placeholder="Email" />
            <label className="label">Password</label>
            <input
              type="password"
              className="input w-full"
              placeholder="Password"
            />
            <div>
              <Link to={"/auth/forgot-password"} className="link link-hover">
                Forgot Password?
              </Link>
              <Link to={"/auth/signup"} className="link link-hover float-right">
                New? Sign Up
              </Link>
            </div>
            <button className="btn btn-neutral mt-4">Login</button>
          </fieldset>
        </div>
      </div>
    </div>
  );
};

export default LogIn;
