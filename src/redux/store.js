import { configureStore } from "@reduxjs/toolkit";
import jobsReducer from "./slices/jobsSlice";
import favouritesReducer from "./slices/favouritesSlice";

export const store = configureStore({
  reducer: {
    jobs: jobsReducer,
    favourites: favouritesReducer,
  },
});