import { configureStore } from '@reduxjs/toolkit'
import authreducer from "./authslice"
import cartreducer from "./cartSlice"

export const store = configureStore({
  reducer: {
    auth:authreducer,
    cart:cartreducer
  }
})