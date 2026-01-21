import { configureStore } from "@reduxjs/toolkit";
import { electronicsApi } from "./Api/Elecronics.Api";
import cartReducer, { getTotal } from "./allslice/cartSlice";
import wishListReducer from "./allslice/wishListSlice";
import orderReducer from "./allslice/orderSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishListReducer,
    orders:orderReducer,
    [electronicsApi.reducerPath]: electronicsApi.reducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(electronicsApi.middleware),
});
store.subscribe(() => {
  const cartItems = store.getState().cart.value;
  localStorage.setItem("cartItems", JSON.stringify(cartItems));
  const wishListItems = store.getState().wishlist.value;
  localStorage.setItem("wishlistItems", JSON.stringify(wishListItems));
});

store.dispatch(getTotal());
