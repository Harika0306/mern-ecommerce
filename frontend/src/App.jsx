import {
  createBrowserRouter,
  Outlet,
  RouterProvider
} from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProductDetails from "./pages/ProductDetails";

import Addproduct from "./admin/AddProduct";
import EditProduct from "./admin/EditProduct";
import ProductList from "./admin/ProductList";

import Navbar from "./components/Navbar";
import Cart from "./pages/Cart";
import CheckoutAddress from "./pages/CheckoutAddress";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";


// LAYOUT
function Layout() {

  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
}


// ROUTES
const router = createBrowserRouter([
  {
    element: <Layout />,

    children: [

      {
        path: "/",
        element: <Home />
      },

      {
        path: "/login",
        element: <Login />
      },

      {
        path: "/signup",
        element: <Signup />
      },

      {
        path: "/cart",
        element: <Cart />
      },

      {
        path: "/product/:id",
        element: <ProductDetails />
      },

      {
        path: "/admin/products",
        element: <ProductList />
      },

      {
        path: "/admin/product/add",
        element: <Addproduct />
      },

      {
        path: "/admin/product/edit/:id",
        element: <EditProduct />
      },

      {
        path: "/checkout-address",
        element: <CheckoutAddress />
      },

      {
        path: "/checkout",
        element: <Checkout />
      },

      {
        path: "/order-success/:id",
        element: <OrderSuccess />
      }

    ]
  }
]);


// APP
export default function App() {

  return (
    <RouterProvider router={router} />
  );
}

