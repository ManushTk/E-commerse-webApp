import { createBrowserRouter } from "react-router-dom";
import Login from "../pages/Login";
import App from "../App";
import Signup from "../pages/Signup";
import Home from "../pages/Home";
import CategoriesOfProducts from "../pages/CategoriesOfProducts";
import Products from "../pages/Products";
import ProductsDetail from "../pages/ProductsDetail";
import Cart from "../pages/Cart";
import WishList from "../pages/WishList";
import BuyNow from "../pages/BuyNow";
import ProtectedRoutes from "../components/ProtectedRoutes";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Login />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
      {
        path: "home",
        element: (
          <ProtectedRoutes>
            <Home />
          </ProtectedRoutes>
        ),
      },
      {
        path: "categories",
        element: (
          <ProtectedRoutes>
            <CategoriesOfProducts />
          </ProtectedRoutes>
        ),
      },

      // CATEGORY PRODUCTS
      {
        path: "products/:category",
        element: (
          <ProtectedRoutes>
            <Products />
          </ProtectedRoutes>
        ),
      },

      // PRODUCT DETAILS
      {
        path: "products/:category/:id",
        element: (
          <ProtectedRoutes>
            <ProductsDetail />
          </ProtectedRoutes>
        ),
      },

      {
        path: "wishlist",
        element: (
          <ProtectedRoutes>
            <WishList />
          </ProtectedRoutes>
        ),
      },
      {
        path: "cart",
        element: (
          <ProtectedRoutes>
            <Cart />
          </ProtectedRoutes>
        ),
      },
      {
        path: "products/:category/:id/buynow",
        element: (
          <ProtectedRoutes>
            <BuyNow />
          </ProtectedRoutes>
        ),
      },
    ],
  },
]);

export default router;
