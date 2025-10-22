import { Link } from "react-router";

const SignUp = () => {
  return (
    <div className="flex justify-center relative items-center bg-amber-200 min-h-screen">
      <Link to={"/"} className="text-3xl absolute top-4 right-4 text-red-700">
        X
      </Link>
      <div className="card bg-base-100 w-full max-w-md shrink-0 shadow-2xl">
        <div className="card-body w-1/2">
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
            <button className="btn btn-neutral mt-4">Sign Up now</button>
          </fieldset>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
