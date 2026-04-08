import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentUser: null,
  users: [
    {
      id: "user-demo",
      name: "Demo User",
      email: "demo@teamflow.app",
      password: "password123",
    },
  ],
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    registerUser: (state, action) => {
      const { name, email, password } = action.payload;
      const existingUser = state.users.find(
        (user) => user.email.toLowerCase() === email.toLowerCase(),
      );

      if (existingUser) {
        state.error = "An account with that email already exists.";
        return;
      }

      const newUser = {
        id: crypto.randomUUID(),
        name,
        email,
        password,
      };

      state.users.push(newUser);
      state.currentUser = {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
      };
      state.error = null;
    },
    loginUser: (state, action) => {
      const { email, password } = action.payload;
      const foundUser = state.users.find(
        (user) =>
          user.email.toLowerCase() === email.toLowerCase() &&
          user.password === password,
      );

      if (!foundUser) {
        state.error = "Invalid email or password.";
        return;
      }

      state.currentUser = {
        id: foundUser.id,
        name: foundUser.name,
        email: foundUser.email,
      };
      state.error = null;
    },
    logoutUser: (state) => {
      state.currentUser = null;
      state.error = null;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
});

export const { registerUser, loginUser, logoutUser, clearAuthError } =
  authSlice.actions;

export const selectCurrentUser = (state) => state.auth.currentUser;
export const selectIsAuthenticated = (state) => Boolean(state.auth.currentUser);
export const selectAuthError = (state) => state.auth.error;

export default authSlice.reducer;
