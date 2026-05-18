import { createSlice } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

const initialState = {
  token: "",
  user: {},
};

if (typeof window !== "undefined") {
  const storedToken = Cookies.get("token");
  const storedUser = localStorage.getItem("user");

  initialState.token = storedToken || "";
  initialState.user = storedUser ? JSON.parse(storedUser) : {};
}

const auth = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login(state, action) {
      const { token, user } = action.payload;

      localStorage.setItem("user", JSON.stringify(user));

      Cookies.set("token", token, {
        expires: 1,
        path: "/",
      });

      state.token = token;
      state.user = user;
    },

    logout(state) {
      localStorage.removeItem("user");

      Cookies.remove("token", { path: "/" });

      state.token = "";
      state.user = {};
    },

    updateUser(state, action) {
      const updatedUser = { ...state.user, ...action.payload };
      localStorage.setItem("user", JSON.stringify(updatedUser));
      state.user = updatedUser;
    },
  },
});

export const { login, logout, updateUser } = auth.actions;
export default auth.reducer;
