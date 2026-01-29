import { red } from "react-native-reanimated/lib/typescript/Colors";

import authReducer from "../slices/authSlice";
import profileReducer from "../slices/profileSlice";
import { configureStore } from "@reduxjs/toolkit";
import locationSlice from "../slices/locationSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        profile: profileReducer,
        location: locationSlice,
    },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;