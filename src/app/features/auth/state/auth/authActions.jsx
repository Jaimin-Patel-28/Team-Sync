import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../../../../config/axiosInstance";

export let loginEmployee = createAsyncThunk(
  "auth/login",
  async (credentials, thunkApi) => {
    try {
      let resposne = await axiosInstance.post("/auth/login", credentials);
      console.log(resposne.data);
      return resposne.data.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  },
);
