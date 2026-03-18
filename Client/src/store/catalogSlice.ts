import { createAsyncThunk, createEntityAdapter, createSlice } from "@reduxjs/toolkit";
import { IProduct } from "../model/IProduct";
import requests from "../api/requests";
import { RootState } from "./store";

// createEntityAdapter - ürünleri id'ye göre normalize ederek saklar (caching)
const catalogAdapter = createEntityAdapter<IProduct>();

// Ürün listesini API'den çek
export const fetchProducts = createAsyncThunk(
    "catalog/fetchProducts",
    async () => {
        return await requests.Catalog.list() as IProduct[];
    }
);

// Tek ürünü API'den çek (önce cache'e bak)
export const fetchProductById = createAsyncThunk(
    "catalog/fetchProductById",
    async (id: number) => {
        return await requests.Catalog.details(id) as IProduct;
    }
);

export const catalogSlice = createSlice({
    name: "catalog",
    initialState: catalogAdapter.getInitialState({ status: "idle" }),
    reducers: {},
    extraReducers: (builder) => {
        // fetchProducts
        builder.addCase(fetchProducts.pending, (state) => {
            state.status = "loading";
        });
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            catalogAdapter.setAll(state, action.payload);
            state.status = "idle";
        });
        builder.addCase(fetchProducts.rejected, (state) => {
            state.status = "failed";
        });

        // fetchProductById
        builder.addCase(fetchProductById.pending, (state) => {
            state.status = "loading";
        });
        builder.addCase(fetchProductById.fulfilled, (state, action) => {
            catalogAdapter.upsertOne(state, action.payload);
            state.status = "idle";
        });
        builder.addCase(fetchProductById.rejected, (state) => {
            state.status = "failed";
        });
    }
});

// Selector'lar - EntityAdapter'dan gelir
export const catalogSelectors = catalogAdapter.getSelectors((state: RootState) => state.catalog);
