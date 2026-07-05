import { configureStore } from "@reduxjs/toolkit";
import  addToCart  from './slice'
import productReducer from './productSlice'   
const store = configureStore({
  reducer: {
    cart: addToCart,
    product: productReducer
  }
})
export default store