//deatils required in location slice 
// latitude: number;
// longitude: number;
// address: string;
// postalCode: string;
//everything will come form home screen where location is being fetched

import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface LocationState {
  latitude: number | null;
  longitude: number | null;
  address: string;
  postalCode: string;
}

const locationSlice = createSlice({
  name: "location",
  initialState: {
    latitude: null,
    longitude: null,
    address: "",
    postalCode: "",
  } as LocationState,
  reducers: {
    setLocationDetails: (state, action: PayloadAction<LocationState>) => {
      state.latitude = action.payload.latitude;
      state.longitude = action.payload.longitude;
      state.address = action.payload.address;
      state.postalCode = action.payload.postalCode;
    },
  },
});

export const { setLocationDetails } = locationSlice.actions;
export default locationSlice.reducer;