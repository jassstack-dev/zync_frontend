import { configureStore } from '@reduxjs/toolkit'

import searchReducer from "../shared/state/searchSlice"


export const store = configureStore({
  reducer: {
    search: searchReducer
  }
})