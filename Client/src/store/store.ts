import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import { catalogSlice } from "./catalogSlice";
import { cartSlice } from "./cartSlice";
import { accountSlice } from "./accountSlice";

export const store = configureStore({
    reducer: {
        catalog: catalogSlice.reducer,
        cart: cartSlice.reducer,
        account: accountSlice.reducer
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector = <T>(selector: (state: RootState) => T) => useSelector(selector);
