import { createSlice , createAsyncThunk} from "@reduxjs/toolkit";
import axios from "axios";

// if we dont have login component we use the below code to verify
export const loginuser = createAsyncThunk(
    "auth/login",
    async(userdata)=>{
        const response = await axios.post("http://localhost:5000/user-login",userdata)
        return response.data
    }
)

const authslice = createSlice({
    name : "auth",
    initialState : {
        // user: null,
        // token:null,
        // loading:false
        token:localStorage.getItem("usertoken")||null
    },
    reducers:{
        loginsuccess:(state,action)=>{
            // state.user=action.payload,
            // state.token=action.payload,
            // state.loading=true
            state.token = action.payload
            localStorage.setItem("usertoken",action.payload)
        },
        logout:(state)=>{
            // state.user=null,
            // state.token=null,
            // state.loading=false
            state.token = action.payload
            localStorage.removeItem("usertoken")
        }
    }
})

export const {loginsuccess,logout}= authslice.actions
export default authslice.reducer