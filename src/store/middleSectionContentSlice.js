import { createSlice } from "@reduxjs/toolkit"

const initialState={
    content:"",
    activeTab:0,
}
const middleSectionContentSlice=createSlice({
    name:"contentMiddleSection",
    initialState,
    reducers:{
        setData(state,action){
            state.content=action.payload;
        },
        setTab(state,action){
            state.content=action.payload
        }
    }
});
export const {setData,setTab}=middleSectionContentSlice.actions;
export default middleSectionContentSlice.reducer;