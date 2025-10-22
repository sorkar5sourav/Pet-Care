import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import AboutUs from "../Pages/AboutUs";
import Homepage from "../Pages/Homepage";
import AuthLayout from "../Layouts/AuthLayout";
import LogIn from "../Pages/LogIn";
// import SignUp from "../Pages/Signup";
import LogAround from "../Pages/LogAround";
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout />,
    children: [
      {
        path: "",
        element: <Homepage></Homepage>,
      },
      {
        // path: "/category/:id",
        // element: <CategoryNews></CategoryNews>,
        // loader: () => fetch("/news.json"),
      },
      {
        path: "/about",
        element: <AboutUs />,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout></AuthLayout>,
    children: [
      {
        path: "/auth/login",
        element: <LogIn />,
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
