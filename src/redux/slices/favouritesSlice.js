import { createSlice } from "@reduxjs/toolkit";

const favouritesSlice = createSlice({
  name: "favourites",
  initialState: { list: [] },
  reducers: {
    addFavourite(state, action) {
      const alreadyIn = state.list.some((job) => job._id === action.payload._id);
      if (!alreadyIn) state.list.push(action.payload);
    },
    removeFavourite(state, action) {
      state.list = state.list.filter((job) => job._id !== action.payload);
    },
  },
});

export const { addFavourite, removeFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;