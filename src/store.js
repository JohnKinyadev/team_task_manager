import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice.js";
import tasksReducer from "./taskSlice.js";
import { loadState, saveState } from "./utils/localStorage.js";

const preloadedState = loadState();

const store = configureStore({
  reducer: {
    auth: authReducer,
    tasks: tasksReducer,
  },
  preloadedState,
});

store.subscribe(() => {
  const state = store.getState();

  saveState({
    auth: state.auth,
    tasks: state.tasks,
  });
});

export { store };
export default store;
