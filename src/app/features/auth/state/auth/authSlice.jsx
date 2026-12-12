import { createSlice } from "@reduxjs/toolkit";
import { loggedInEmployee, loginEmployee } from "./authActions";

let authSlice = createSlice({
  name: "auth",
  initialState: {
    employee: null,
    isLoading: false,
  },
  reducers: {
    addEmployee: (state, action) => {
      state.employee = action.payload;
      state.isLoading = false;
    },
    removeEmployee: (state) => {
      state.employee = null;
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // post(/auth/login)
      .addCase(loginEmployee.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginEmployee.fulfilled, (state, action) => {
        state.employee = action.payload;
        state.isLoading = false;
      })
      .addCase(loginEmployee.rejected, (state) => {
        state.isLoading = false;
      })

      // get(/auth/me)
      .addCase(loggedInEmployee.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loggedInEmployee.fulfilled, (state, action) => {
        state.employee = action.payload;
        state.isLoading = false;
      })
      .addCase(loggedInEmployee.rejected, (state) => {
        state.isLoading = false;
      });
  },
});

export let { addEmployee, removeEmployee } = authSlice.actions;
export default authSlice.reducer;
