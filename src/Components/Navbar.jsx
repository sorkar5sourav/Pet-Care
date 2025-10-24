import { Link } from "react-router-dom";
import MyContainer from "./MyContainer";
import MyLink from "./MyLink";
import { AuthContext } from "../context/AuthContext";
import { useContext } from "react";
import { toast } from "react-toastify";
import { RingLoader } from "react-spinners";
const Navbar = () => {
  const { user, signoutUserFunc, setUser, loading } = useContext(AuthContext);
  // console.log(user);
  const handleSignout = () => {
    signoutUserFunc()
      .then(() => {
        toast.success("Signout successful");
        setUser(null);
      })
      .catch((e) => {
        toast.error(e.message);
      });
  };
  return (
    <div className="bg-base-100 shadow-sm w-full ">
      <MyContainer className=" navbar p-4">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <MyLink to={"/"}>Home</MyLink>
              </li>
              <li>
                <MyLink to={"/service"}>Services</MyLink>
              </li>
              <li>
                <MyLink to={"/profile"}>Profile</MyLink>
              </li>
            </ul>
          </div>
          <Link to="/">
            <div className="flex items-center text-xl font-bold text-violet-600">
              <img
                src="https://i.ibb.co/39pZGd84/Gemini-Generated-Image-xhlddwxhlddwxhld.png"
                className="h-10 mr-2 w-10"
              />
              HERO.IO
            </div>
          </Link>
        </div>
        <div className="navbar-center menu menu-horizontal gap-10 hidden lg:flex">
          <MyLink to={"/"}>Home</MyLink>

          <MyLink to={"/service"}>Services</MyLink>

          <MyLink to={"/profile"}>Profile</MyLink>
        </div>
        <div className="navbar-end">
          {loading ? (
            <RingLoader color="#e74c3c" />
          ) : user ? (
            <div className="dropdown dropdown-hover dropdown-end">
              <div tabIndex={0} role="button" className="">
                <img
                  tabIndex={0}
                  role="button"
                  src={
                    user?.photoURL ||
                    "https://i.ibb.co.com/rRsXMwTN/profile-demo.webp"
                  }
                  className="h-10 rounded-full hover:scale-110 transition-transform duration-200 mx-auto"
                  alt=""
                />
              </div>
              <ul
                tabIndex="-1"
                className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
              >
                <li>
                  <h2 className="btn bg-white border-none h-10 text-lg">
                    {user?.displayName}
                  </h2>
                </li>
                <li>
                  <div onClick={handleSignout} className="my-btn w-full">
                    Sign Out
                  </div>
                </li>
              </ul>
            </div>
          ) : (
            <button className="my-btn">
              <Link className="hover:underline" to={"/auth/signup"}>
                Sign Up
              </Link>
              /
              <Link className="hover:underline" to={"/auth/login"}>
                Log In
              </Link>
            </button>
          )}
        </div>
      </MyContainer>
    </div>
  );
};

export default Navbar;

//
//
