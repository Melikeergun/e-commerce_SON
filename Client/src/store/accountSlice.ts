import { createAsyncThunk, createSlice, isAnyOf } from "@reduxjs/toolkit";
import { UserDto } from "../model/UserDto";
import requests from "../api/requests";
import { router } from "../router/Routes";
import { toast } from "react-toastify";

export interface AccountState {
    user: UserDto | null;
}

const initialState: AccountState = {
    user: null
};

// Login veya Register için
export const signInUser = createAsyncThunk<UserDto, any>(
    "account/signInUser",
    async (data, thunkAPI) => {
        try {
            const userDto = await requests.Account.login(data);
            // Sepeti backend zaten cookie üzerinden tutuyor olabilir,
            // ama login olunca kullanıcı sepeti de dönecek şekilde ayarlanabilir.
            // Şimdilik token'ı local storage'a koyalım.
            localStorage.setItem("user", JSON.stringify(userDto));
            return userDto;
        } catch (error: any) {
            return thunkAPI.rejectWithValue({ error: error.data });
        }
    }
);

// Sayfa yenilendiğinde (App.tsx başlangıcında) mevcut kullanıcıyı al
export const fetchCurrentUser = createAsyncThunk<UserDto>(
    "account/fetchCurrentUser",
    async (_, thunkAPI) => {
        // Token'ı req interceptor gönderiyor
        try {
            const userDto = await requests.Account.currentUser();
            localStorage.setItem("user", JSON.stringify(userDto));
            return userDto;
        } catch (error: any) {
            return thunkAPI.rejectWithValue({ error: error.data });
        }
    },
    {
        // Eğer local storage'da token yoksa hiç istek atma
        condition: () => {
            if (!localStorage.getItem("user")) return false;
        }
    }
);

export const accountSlice = createSlice({
    name: "account",
    initialState,
    reducers: {
        signOut: (state) => {
            state.user = null;
            localStorage.removeItem("user");
            router.navigate("/");
        },
        setUser: (state, action) => {
            state.user = action.payload;
        }
    },
    extraReducers: (builder => {
        builder.addCase(fetchCurrentUser.rejected, (state) => {
            // Token süresi dolduysa
            state.user = null;
            localStorage.removeItem("user");
            toast.error("Session expired - please login again");
            router.navigate("/");
        });
        
        // signInUser ve fetchCurrentUser başarılı olduğunda state'e ekle
        builder.addMatcher(isAnyOf(signInUser.fulfilled, fetchCurrentUser.fulfilled), (state, action) => {
            state.user = action.payload;
        });
        builder.addMatcher(isAnyOf(signInUser.rejected), (_, action) => {
            throw action.payload;
        });
    })
});

export const { signOut, setUser } = accountSlice.actions;
