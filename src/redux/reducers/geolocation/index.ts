import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface GeolocationState {
  latitude: number | null;
  longitude: number | null;
  accuracy: number | null;
  isLoading: boolean;
  error: string | null;
  timestamp: number | null;
  hasPermission: boolean | null;
}

const initialState: GeolocationState = {
  latitude: null,
  longitude: null,
  accuracy: null,
  isLoading: false,
  error: null,
  timestamp: null,
  hasPermission: null,
};

interface LocationPayload {
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: number;
}

export const geolocationSlice = createSlice({
  name: "geolocation",
  initialState,
  reducers: {
    setLoadingLocation: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    setLocationSuccess: (state, action: PayloadAction<LocationPayload>) => {
      state.latitude = action.payload.latitude;
      state.longitude = action.payload.longitude;
      state.accuracy = action.payload.accuracy;
      state.timestamp = action.payload.timestamp;
      state.isLoading = false;
      state.error = null;
      state.hasPermission = true;
    },
    setLocationError: (state, action: PayloadAction<string>) => {
      state.isLoading = false;
      state.error = action.payload;
      state.hasPermission = false;
    },
    setPermissionGranted: (state) => {
      state.hasPermission = true;
    },
    setPermissionDenied: (state) => {
      state.hasPermission = false;
      state.error = "Geolocation permission denied";
    },
    clearLocationData: (state) => {
      state.latitude = null;
      state.longitude = null;
      state.accuracy = null;
      state.timestamp = null;
      state.error = null;
      state.isLoading = false;
    },
    updateLocation: (state, action: PayloadAction<LocationPayload>) => {
      state.latitude = action.payload.latitude;
      state.longitude = action.payload.longitude;
      state.accuracy = action.payload.accuracy;
      state.timestamp = action.payload.timestamp;
    },
  },
});

// Action creators are generated for each case reducer function
export const {
  setLoadingLocation,
  setLocationSuccess,
  setLocationError,
  setPermissionGranted,
  setPermissionDenied,
  clearLocationData,
  updateLocation,
} = geolocationSlice.actions;

export default geolocationSlice.reducer;
