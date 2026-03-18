import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ICart } from "../model/ICart";
import requests from "../api/requests";

interface CartState {
    cart: ICart | null;
    status: string;
}

const initialState: CartState = {
    cart: null,
    status: "idle"
};

// Sepeti API'den getir
export const fetchCart = createAsyncThunk(
    "cart/fetchCart",
    async () => {
        return await requests.Cart.get() as ICart;
    }
);

// Sepete ürün ekle
export const addCartItem = createAsyncThunk(
    "cart/addCartItem",
    async ({ productId, quantity = 1 }: { productId: number; quantity?: number }) => {
        return await requests.Cart.addItem(productId, quantity) as ICart;
    }
);

// Sepetten ürün çıkar
export const removeCartItem = createAsyncThunk(
    "cart/removeCartItem",
    async ({ productId, quantity = 1 }: { productId: number; quantity?: number }) => {
        return await requests.Cart.deleteItem(productId, quantity) as ICart;
    }
);

export const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        // Sepeti doğrudan set etmek için (opsiyonel)
        setCart: (state, action) => {
            state.cart = action.payload;
        }
    },
    extraReducers: (builder) => {
        // fetchCart
        builder.addCase(fetchCart.pending, (state) => {
            state.status = "loading";
        });
        builder.addCase(fetchCart.fulfilled, (state, action) => {
            state.cart = action.payload;
            state.status = "idle";
        });
        builder.addCase(fetchCart.rejected, (state) => {
            state.status = "failed";
            // Cart'ı null bırak, Header'da güvenli erişim var
        });

        // addCartItem
        builder.addCase(addCartItem.pending, (state) => {
            state.status = "loading";
        });
        builder.addCase(addCartItem.fulfilled, (state, action) => {
            state.cart = action.payload;
            state.status = "idle";
        });
        builder.addCase(addCartItem.rejected, (state) => {
            state.status = "failed";
        });

        // removeCartItem
        builder.addCase(removeCartItem.pending, (state) => {
            state.status = "loading";
        });
        builder.addCase(removeCartItem.fulfilled, (state, action) => {
            state.cart = action.payload;
            state.status = "idle";
        });
        builder.addCase(removeCartItem.rejected, (state) => {
            state.status = "failed";
        });
    }
});

export const { setCart } = cartSlice.actions;
