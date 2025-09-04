import { createSlice } from "@reduxjs/toolkit";

const initialState={
    clientName: '',
    clientEmail : '',
}

const usernameSlice = createSlice({
    name: "username",
    initialState,
    reducers: {
        getClientName : (state, action)=>{
            state.clientName = action.payload;
        },
        getClientEmail : (state,action)=>{
            state.clientEmail = action.payload;
        }
    },
})

export const {getClientName, getClientEmail} = usernameSlice.actions;
export default usernameSlice.reducer;