import { createSlice } from "@reduxjs/toolkit";
import { errorToast, successToast } from "../../helper/Toast";

const initialState = {
  value: localStorage.getItem("wishlistItems")
    ? JSON.parse(localStorage.getItem("wishlistItems"))
    : [],
  totalWishlist: localStorage.getItem("wishlistItems")
    ? JSON.parse(localStorage.getItem("wishlistItems")).length
    : 0,
};

const wishListSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    addWishList: (state, action) => {
      const item = action.payload;
      const existingItem = state.value.find((i) => i.id === item.id);
      if (existingItem) {
        errorToast(`${action.payload.title} already in wishlist`);
      } else {
        state.value.push({ ...item , quantity: 1 });
        state.totalWishlist = state.value.length;
        successToast(`${action.payload.title} added to wishlist`);
      }
      //  state.totalWishlist += 1;
      localStorage.setItem("wishlistItems", JSON.stringify(state.value)); 
      
    },
    removeWishList: (state, action) => {
      const item = action.payload;
      const existingItem = state.value.find((i) => i.id === item.id);
      if (existingItem) {
        state.value = state.value.filter((i) => i.id !== item.id);
       state.totalWishlist = state.value.length; // Update total count
        localStorage.setItem("wishlistItems", JSON.stringify(state.value));
        localStorage.setItem("wishlistQuantity", state.totalWishlist.toString());
        errorToast(`${action.payload.title} removed from wishlist`);
      }
    },
   
  },
 
});
export const { addWishList, removeWishList } = wishListSlice.actions;
export default wishListSlice.reducer;
