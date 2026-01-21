import { useState } from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
  ScrollRestoration,
} from "react-router-dom";
import RootLayout from "./components/RootLayout/RootLayout";

import Home from "./Pages/Home/Home";
import Shop from "./Pages/Shop/Shop";
import ProductPage from "./Pages/Pruduct/ProductPage";
import Cart from "./Pages/Cart/Cart";
import WishList from "./Pages/Wishlist/WishList";
import Contact from "./Pages/Contact/Contact";
import Login from "./Pages/Login/Login";
import Register from "./Pages/Register/Register";
import Search from "./Pages/Search/Search";
import NestedComments from "./components/NestedComments";
import About from "./Pages/About/About";
import Blog from "./Pages/Blog/Blog";
import Checkout from "./Pages/Checkout/Checkout";
import OrderSummary from "./Pages/OrderSummary/OrderSummary";
import TrackOrder from "./Pages/Track-Order/TrackOrder";

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route element={<ScrollRestoration />} />
        <Route index element={<Home />} />
        <Route path="/shop/:slug" element={<Shop />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/search" element={<Search />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-summary" element={<OrderSummary />} />
        <Route path="/track-order" element={<TrackOrder />} />
        <Route path="/wishlist" element={<WishList />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/nested" element={<NestedComments />} />
      </Route>
    )
  );

  return <RouterProvider router={router} />;
}

export default App;
