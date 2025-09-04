import { createSlice } from "@reduxjs/toolkit"

const initialState={
    initials:[],
}

const signatureInitialSlice=createSlice({
    name:"signatureInitialSlice",
    initialState,
    reducers:{
        setSignatureInitials(state,action){
            console.log('yes');
            console.log(action.payload)
            state.initials.push(action.payload);
        }
    }
});


export const {setSignatureInitials}=signatureInitialSlice.actions;
export default signatureInitialSlice.reducer;