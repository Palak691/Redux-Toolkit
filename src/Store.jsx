import { configureStore } from '@reduxjs/toolkit'
import counterReducer from './Features/Counter'



export const Store = configureStore({
  reducer: {
    counter : counterReducer
  },
})
