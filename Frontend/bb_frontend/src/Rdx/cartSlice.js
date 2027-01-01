import { createSlice } from "@reduxjs/toolkit";


const cartSlice = createSlice({
    name:"cart",
    initialState:{
        items :[]
    },
    reducers:{
        addToCart:(state,action)=>{
            state.items=action.payload
        },
        showCart:(state,action)=>{
            state.items=action.payload
        },
        deleteItem:(state,action)=>{
            state.items=action.payload
        },
        clearCart:(state)=>{
            state.items=[]
        }
    }
})

export const {addToCart,showCart,deleteItem,clearCart} =cartSlice.actions

export default cartSlice.reducer