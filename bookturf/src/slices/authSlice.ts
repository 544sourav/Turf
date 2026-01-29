import { createSlice, PayloadAction } from "@reduxjs/toolkit";
// import { getauth } from "../utils/storage";

interface AuthState {
  signupdata: any | null;
  // token: string | null;
  isSignedIn: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  signupdata: null,
  // token:  null,
  isSignedIn: false,
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setSignupData(state, action: PayloadAction<any>) {
      state.signupdata = action.payload;
    },
    // setToken(state, action: PayloadAction<string | null>) {
    //   state.token = action.payload;
    // },
    setIsSignedIn(state, action: PayloadAction<boolean>) {
      state.isSignedIn = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
  },
});

export const { setSignupData, setIsSignedIn, setLoading, setError } =
  authSlice.actions;

export default authSlice.reducer;
