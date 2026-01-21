import { createSlice } from "@reduxjs/toolkit";
import { errorToast, infoToast, successToast } from "../../helper/Toast";

const initialState = {
  value: localStorage.getItem("cartItems")
    ? JSON.parse(localStorage.getItem("cartItems"))
    : [],
  totalQuantity: 0,
  totalAmount: 0,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existingItem = state.value.find((i) => i.id === item.id);
      const discountedPrice =
        item.price - (item.price * (item.discountPercentage || 0)) / 100;
      if (existingItem) {
        existingItem.quantity += 1;
        infoToast(`${action.payload.title} quantity increased to cart`);
      } else {
        state.value.push({ ...item, quantity: 1 });
        successToast(`${action.payload.title} added to cart`);
      }

      state.totalQuantity += 1;
      state.totalAmount += discountedPrice;
    },

    // =================decrease quanity =============
    decreaseCart: (state, action) => {
      const item = action.payload;
      const existingItem = state.value.find((i) => i.id === item.id);

      if (existingItem && existingItem.quantity > 1) {
        existingItem.quantity -= 1;
        infoToast(`${action.payload.title} quantity decreased to cart`);
      } else if (existingItem && existingItem.quantity === 1) {
        // Do nothing, keep quantity at 1
        errorToast(` quantity cannot be less than 1`);
      }
      localStorage.setItem("cartItems", JSON.stringify(state.value));
    },

    // ===============remove item from cart===============
    removeCart: (state, action) => {
      const item = action.payload;
      const existingItem = state.value.find((i) => i.id === item.id);
      if (existingItem) {
        state.value = state.value.filter((i) => i.id !== item.id);
        localStorage.setItem("cartItems", JSON.stringify(state.value));
        errorToast(`${action.payload.title} removed from cart`);
      }
    },
    // ===============total price calculation===============
    getTotal: (state) => {
      const cartAllItemReducer = state.value.reduce(
        (cartInfo, cartItem) => {
          const { price, quantity, discountPercentage = 0 } = cartItem;
          // Calculate discounted price for each item
          const discountedPrice = price - (price * discountPercentage) / 100;
          const totalPrice = discountedPrice * quantity;
          cartInfo.totalAmount += totalPrice;
          cartInfo.totalItem += quantity;
          return cartInfo;
        },
        {
          totalAmount: 0,
          totalItem: 0,
        }
      );
      state.totalQuantity = cartAllItemReducer.totalItem;
      state.totalAmount = cartAllItemReducer.totalAmount;
    },
    // Clear entire cart after successful order
    clearCart: (state) => {
      state.value = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
      localStorage.removeItem("cartItems");
    },
  },
});

// Action creators are generated for each case reducer function
export const { addToCart, decreaseCart, getTotal, removeCart, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
