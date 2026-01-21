import { createSlice } from "@reduxjs/toolkit";
import { errorToast, infoToast, successToast } from "../../helper/Toast";

// Load initial orders from localStorage
const getInitialOrders = () => {
    try {
        const savedOrders = localStorage.getItem("orderItems");
        return savedOrders ? JSON.parse(savedOrders) : [];
    } catch (error) {
        console.error("Error loading orders from localStorage:", error);
        return [];
    }
};

export const orderSlice = createSlice({
    name: "order",
    initialState: {
        orders: getInitialOrders(),
    },
    reducers: {
        placeOrder: (state, action) => {
            if (Array.isArray(action.payload)) {
                state.orders.push(...action.payload);
            } else {
                state.orders.push(action.payload);
            }
            localStorage.setItem("orderItems", JSON.stringify(state.orders));
            successToast("Order placed successfully!");
        },
        showOrders: (state, action) => {
            // No need to load from localStorage here since we're already 
            // loading in initialState and keeping it in sync in placeOrder
            return state;
        }
    },
})

export const { placeOrder , showOrders} = orderSlice.actions
export default orderSlice.reducer