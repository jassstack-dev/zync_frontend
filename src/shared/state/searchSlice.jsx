import { createSlice } from "@reduxjs/toolkit";


const searchSlice = createSlice({
  name: "search",
  initialState: {
    searchData: null,
    searchQuery: "",
  },
  reducers: {
    setSearchData: (state, action) => {
      state.searchData = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    clearSearch: (state) => {
      state.searchData = null;
      state.searchQuery = "";
    },
  },
});

export const { setSearchData, setSearchQuery, clearSearch } =
  searchSlice.actions;

export default searchSlice.reducer;