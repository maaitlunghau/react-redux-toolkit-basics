import axios from "axios";
import { createAsyncThunk, createSlice, isRejectedWithValue } from "@reduxjs/toolkit";

const API_URL: string = "/api/v1/products";

// async middleware to fetch products 
export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async () => {
        try {
            const res = await axios.get(API_URL);
            return res.data.data;

        } catch (error) {
            return isRejectedWithValue(
                error instanceof Error ? error.message : "Unknown error"
            )
        }
    }
);

export interface Product {
    id: number;
    name: string;
    price: number;
    quantity: number;
    status: string;
    description: string;
}

interface ProductState {
    items: Product[],
    getProductLoading: "idle" | "loading" | "success" | "failed"
}

const initialState: ProductState = {
    items: [],
    getProductLoading: "idle",
}

const productSlice = createSlice({
    name: "products",
    initialState: initialState,
    reducers: {
        // TODO: ...
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => {
                state.getProductLoading = "loading";
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.getProductLoading = "success";
                console.log("payload:", action.payload);
                state.items = action.payload;
            })
            .addCase(fetchProducts.rejected, (state) => {
                state.getProductLoading = "failed";
            })
    }
});

export default productSlice.reducer;