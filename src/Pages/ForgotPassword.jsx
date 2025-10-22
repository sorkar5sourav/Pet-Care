import React from "react";
import { Link } from "react-router";

const ForgotPassword = () => {
  return (
    <div className="flex justify-center items-center p-4 min-h-screen relative bg-amber-200">
      <Link to={"/"} className="text-3xl absolute top-4 right-4 text-red-700">
        X
      </Link>
      <div className="card text-center bg-base-100 w-full max-w-lg shrink-0 shadow-2xl">
        <h2 className="text-3xl font-bold text-center my-8">
          Cant remember your password?
        </h2>
        <p>
          Enter your email address below <br /> we'll send you a link to reset
          your password.
        </p>
        <div className="card-body">
          <div className="border border-gray-200 w-full mb-5"></div>
          <fieldset className="fieldset">
            <label className="label">Email</label>
            <input type="email" className="input w-full" placeholder="Email" />

            <button className="btn btn-neutral w-3/5 ml-auto mt-4">
              Send reset Link
            </button>
          </fieldset>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
