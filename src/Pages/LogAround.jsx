import React from "react";
import { Link } from "react-router";

const LogAround = () => {
  return (
    <div className="flex justify-center relative items-center p-4 bg-amber-200 min-h-screen">
      <Link to={"/"} className="text-3xl absolute top-4 right-4 text-red-700">
        X
      </Link>
      <div className="card bg-base-100 w-full max-w-md shrink-0 shadow-2xl">
        <h2 className="text-3xl font-bold text-center my-8">Sign Up Now</h2>
        <div className="card-body ">
          <div className="border border-gray-200 w-full mb-2"></div>
          <fieldset className="fieldset">
            <label className="label">enter Email </label>
            <input type="email" className="input w-full" placeholder="Email" />
            <label className="label">Password as</label>
            <input
              type="password"
              className="input w-full"
              placeholder="Password"
            />
            <label className="label">Name</label>
            <input type="text" className="input w-full" placeholder="Name" />
            <label className="label">Phone</label>
            <input type="text" className="input w-full" placeholder="Phone" />
            <div>
              <a className="link link-hover">Already registered?</a>
              <Link to={"/auth/login"} className="link link-hover float-right">
                Log In
              </Link>
            </div>
            <button className="btn btn-neutral mt-4">Sign Up</button>
          </fieldset>
        </div>
      </div>
    </div>
  );
};

export default LogAround;
