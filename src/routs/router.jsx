import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import AboutUs from "../Pages/AboutUs";
import Homepage from "../Pages/Homepage";
import AuthLayout from "../Layouts/AuthLayout";
import LogIn from "../Pages/LogIn";
// import SignUp from "../Pages/Signup";
import LogAround from "../Pages/LogAround";
import Details from "../Pages/Details";
import ForgotPassword from "../Pages/ForgotPassword";
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      {
        path: "",
        element: <Homepage />,
      },

      {
        path: "/about",
        element: <AboutUs />,
      },

      {
        path: "/details/:id",
        element: <Details />,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "/auth/login",
        element: <LogIn />,
      },
      {
        path: "/auth/forgot-password",
        element: <ForgotPassword />,
      },
      {
        path: "/auth/signup",
        element: <LogAround />,
      },
    ],
  },

  {
    path: "/profile",
    element: <h2>Profile</h2>,
  },
  {
    path: "/*",
    element: <h2>404 NOT FOUND</h2>,
  },
  //   {
  //     path: "/",
  //   },
]);

export default router;
