import { Link } from "react-router";
import MyContainer from "./MyContainer";
import MyLink from "./MyLink";

const Navbar = () => {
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
                <MyLink to={"/about"}>About Us</MyLink>
              </li>
              <li>
                <MyLink to={"/profile"}>Profile</MyLink>
              </li>
            </ul>
          </div>
          <Link to="/">
            <div className="flex items-center text-xl font-bold text-violet-600">
              <img
                src="https://i.ibb.co.com/39pZGd84/Gemini-Generated-Image-xhlddwxhlddwxhld.png"
                className="h-10 mr-2 w-10"
              />
              HERO.IO
            </div>
          </Link>
        </div>
        <div className="navbar-center menu menu-horizontal gap-10 hidden lg:flex">
          <MyLink to={"/"}>Home</MyLink>

          <MyLink to={"/about"}>About Us</MyLink>

          <MyLink to={"/profile"}>Profile</MyLink>
        </div>
        <div className="navbar-end">
          <Link className="btn btn-primary" to={"/auth/login"}>
            Login
          </Link>
        </div>
      </MyContainer>
    </div>
  );
};

export default Navbar;

//
//
