import {
  createBrowserRouter,
} from "react-router-dom";

/* LAYOUT */
import MainLayout from "../layout/MainLayout";

/* AUTH */
import Login from "../modules/auth/Login";

import ForgotPassword from "../modules/auth/ForgotPassword";

import Register from "../modules/auth/Register";

import VerifyOtp from "../modules/auth/VerifyOtp";

import NewPassword from "../modules/auth/NewPassword";

import Success from "../modules/auth/Success";

/* DASHBOARD */
import Dashboard from "../modules/dashboard/Dashboard";

/* PRODUCTS */
import Products from "../modules/products/Products";

import AddProduct from "../modules/products/AddProduct";

import ViewProduct from "../modules/products/ViewProduct";

import EditProduct from "../modules/products/EditProduct";

// Orders
import Orders from "../modules/orders/Orders";

import ViewOrder from "../modules/orders/ViewOrder";

const router = createBrowserRouter([
  /* AUTH */
  {
    path: "/",
    element: <Login />,
  },

  {
    path: "/forgot-password",
    element: <ForgotPassword />,
  },

  {
    path: "/register",
    element: <Register />,
  },

  {
    path: "/verify-otp",
    element: <VerifyOtp />,
  },

  {
    path: "/new-password",
    element: <NewPassword />,
  },

  {
    path: "/success",
    element: <Success />,
  },

  /* MAIN LAYOUT */
  {
    element: <MainLayout />,

    children: [
      /* DASHBOARD */
      {
        path: "/dashboard",
        element: <Dashboard />,
      },

      /* PRODUCTS */
      {
        path: "/products",
        element: <Products />,
      },

      {
        path: "/products/add",
        element: <AddProduct />,
      },

      {
        path: "/products/view/:id",
        element: <ViewProduct />,
      },

      {
        path: "/products/edit/:id",
        element: <EditProduct />,
      },
       /* ORDERS */
  {
    path: "/orders",
    element: <Orders />,
  },

  {
  path: "/orders/view/:id",
  element: <ViewOrder />,
},

    ],
  },
]);

export default router;


// import {
//   createBrowserRouter,
// } from "react-router-dom";

// import MainLayout from "../layout/MainLayout";

// import Login from "../modules/auth/Login";
// import ForgotPassword from "../modules/auth/ForgotPassword";
// import Register from "../modules/auth/Register";
// import VerifyOtp from "../modules/auth/VerifyOtp";
// import NewPassword from "../modules/auth/NewPassword";
// import Success from "../modules/auth/Success";

// import Dashboard from "../modules/dashboard/Dashboard";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Login />,
//   },
//   {
//     path: "/forgot-password",
//     element: <ForgotPassword />,
//   },
//   {
//     path: "/register",
//     element: <Register />,
//   },
//   {
//     path: "/verify-otp",
//     element: <VerifyOtp />,
//   },
//   {
//     path: "/new-password",
//     element: <NewPassword />,
//   },
//   {
//     path: "/success",
//     element: <Success />,
//   },



//   {
//     path: "/dashboard",
//     element: <MainLayout />,
//     children: [
//       {
//         index: true,
//         element: <Dashboard />,
//       },

      
//     ],
//   },
// ]);

// export default router;