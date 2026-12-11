import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../app/features/auth/state/auth/authSlice";

export let store = configureStore({
  reducer: {
    auth: authReducer,
  },
});
