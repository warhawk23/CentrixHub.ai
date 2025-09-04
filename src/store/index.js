// "use client";
import { configureStore } from "@reduxjs/toolkit";
import tabReducer from "./tabSlice";
import filterReducer from "./filterSlice";
import clientReducer from "./clientSlice";
import authReducer from "./authSlice";
import clientUserName from "./usernameSlice";
import middleSectionContentSlice from "./middleSectionContentSlice";
import signatureInitialSlice from "./signatureInitialSlice";
import shapeProperties from "./shapeProperties";
const store = configureStore({
  reducer: {
    tab: tabReducer,
    auth: authReducer,
    client: clientReducer,
    filters: filterReducer,
    username: clientUserName,
    content: middleSectionContentSlice,
    shapeProperties: shapeProperties,
    signatureInitial: signatureInitialSlice,
  },
});

export default store;
