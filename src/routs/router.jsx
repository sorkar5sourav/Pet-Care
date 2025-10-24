import { createBrowserRouter } from "react-router-dom";
import HomeLayout from "../Layouts/HomeLayout";
import Services from "../Pages/Services";
import Homepage from "../Pages/Homepage";
import AuthLayout from "../Layouts/AuthLayout";
import LogIn from "../Pages/LogIn";
// import SignUp from "../Pages/Signup";
import LogAround from "../Pages/LogAround";
import Details from "../Pages/Details";
import ForgotPassword from "../Pages/ForgotPassword";
import PrivateRoute from "./PrivateRoute";
import Profile from "../Pages/Profile";
import UpdateProfile from "../Pages/UpdateProfile";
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
        path: "/service",
        element: <Services />,
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path: "/update-profile",
        element: (
          <PrivateRoute>
            <UpdateProfile />
          </PrivateRoute>
        ),
      },
      {
        path: "/details/:id",
        element: (
          <PrivateRoute>
            <Details />
          </PrivateRoute>
        ),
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
    path: "/*",
    element: <h2>404 NOT FOUND</h2>,
  },
  //   {
  //     path: "/",
  //   },
]);

export default router;
