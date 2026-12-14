import { createSlice } from "@reduxjs/toolkit";

const gptSlice = createSlice({
  name: "gpt",
  initialState: {
    toggleGptSearch: false,
    gptMovieList: null,
    gptMovieQuery: null,
    isLoading: false,
    error: null,
  },
  reducers: {
    setToggleGptSearch: (state) => {
      state.toggleGptSearch = !state.toggleGptSearch;
    },
    setGptLoading: (state, action) => {
      state.isLoading = action.payload;
      if (action.payload) state.error = null;
    },
    setGptError: (state, action) => {
      state.error = action.payload;
      state.isLoading = false;
    },
    addGptResults: (state, action) => {
      const { movieQuery, movieResults } = action.payload;
      state.gptMovieList = movieResults;
      state.gptMovieQuery = movieQuery;
      state.isLoading = false;
      state.error = null;
    },
  },
});

export const { setToggleGptSearch, setGptLoading, setGptError, addGptResults } =
  gptSlice.actions;
export default gptSlice.reducer;
