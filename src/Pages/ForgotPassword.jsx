import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { toast } from "react-hot-toast";
import { useLocation } from "react-router-dom";

const ForgotPassword = () => {
  const { sendPassResetEmailFunc, loading, setLoading } =
    useContext(AuthContext);
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email || "");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleForgetPassword = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email) {
      setError("Please enter your email address");
      setLoading(false);
      return;
    }

    try {
      await sendPassResetEmailFunc(email);
      setIsSubmitted(true);
      toast.success("Password reset email sent! Check your inbox.");
    } catch (error) {
      setError(error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };
  if (isSubmitted) {
    window.open(
      "https://mail.google.com/mail/u/0/?tab=rm&ogbl=#inbox",
      "_blank"
    );
    return (
      <div className="flex justify-center text-white items-center p-4 flex-1 relative ">
        <Link
          to={"/"}
          className="text-xl md:text-3xl absolute top-4 right-4 text-red-700"
        >
          X
        </Link>
        <div className="card text-center bg-[#82b0c4] my-25 w-full max-w-lg shrink-0 shadow-2xl">
          <div className="card-body">
            <div className="text-6xl mb-4">📧</div>
            <h2 className="text-3xl font-bold text-center my-8 text-green-700">
              Email Sent!
            </h2>
            <p className="text-lg mb-6">
              We've sent a password reset link to <strong>{email}</strong>
            </p>
            <p className="text-sm font-semibold text-gray-600 mb-6">
              Please check your email and follow the instructions to reset your
              password. The link will expire in 1 hour.
            </p>
            <div className="flex flex-col gap-4">
              <Link
                to={"/auth/login"}
                className="btn btn-soft btn-primary w-full"
              >
                Back to Login
              </Link>
              <button
                onClick={() => setIsSubmitted(false)}
                className="btn btn-outline w-full"
              >
                Send Another Email
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center p-4 flex-1 grow relative text-white">
      <Link
        to={"/"}
        className="text-xl md:text-3xl absolute top-4 right-4 text-red-700"
      >
        X
      </Link>
      <div className="card text-center bg-[#17435e] my-25 w-full max-w-lg shrink-0 shadow-2xl">
        <h2 className="text-3xl font-bold text-center my-8">
          Can't remember your password?
        </h2>
        <p>
          Enter your email address below <br /> we'll send you an email to reset
          your password.
        </p>
        <div className="card-body">
          <div className="border border-gray-200 w-full mb-5"></div>
          <form onSubmit={handleForgetPassword}>
            <fieldset className="fieldset">
              <label className="label">Email</label>
              <input
                name="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`input font-semibold text-black w-full ${
                  error ? "input-error" : ""
                }`}
                placeholder="Enter your email address"
                required
                disabled={loading}
              />
              {error && <div className="text-error text-sm mt-2">{error}</div>}
              <div className="flex justify-between items-center mt-4">
                <Link to={"/auth/login"} className="text-lg font-bold">
                  ↩️ Go Back
                </Link>
                <button
                  type="submit"
                  className="btn btn-outline btn-success w-3/5 ml-auto"
                  disabled={loading || !email}
                >
                  {loading ? "Sending..." : "Send Reset Link"}
                </button>
              </div>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
