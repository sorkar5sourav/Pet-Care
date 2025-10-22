import React from "react";
import { Link } from "react-router";

const LogIn = () => {
  return (
    <div className="flex justify-center items-center min-h-screen relative bg-amber-200">
      <Link to={"/"} className="text-3xl absolute top-4 right-4 text-red-700">
        X
      </Link>
      <div className="card bg-base-100 w-full max-w-md shrink-0 shadow-2xl">
        <div className="card-body">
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
              <a className="link link-hover">Forgot password?</a>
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
