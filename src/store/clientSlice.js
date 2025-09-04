// src/store/slices/clientSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  clientId: null,
  chatId :null,
};

const clientSlice = createSlice({
  name: "client",
  initialState,
  reducers: {
    setClientId: (state, action) => {
      state.clientId = action.payload;
    },
    setChatId : (state , action)=>{
      state.chatId = action.payload;
    }
  },
});

export const { setClientId,setChatId } = clientSlice.actions;

export default clientSlice.reducer;
