import {createSlice, PayloadAction} from "@reduxjs/toolkit";

interface ProfileState {
    user : any | null;
    isloading?: boolean;
}

const initialState: ProfileState = {
    user: null,
    isloading: false,
};


const profileSlice = createSlice({
    name: 'profile',
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<any>) => {
            state.user = action.payload;
        },
        setLoading: (state, action: PayloadAction<boolean>) => {
            state.isloading = action.payload;
        }
    },
});

export const {setUser} = profileSlice.actions;
export default profileSlice.reducer;