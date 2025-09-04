// src/redux/filterSlice.js
import { createSlice } from "@reduxjs/toolkit";

// Initial state for filters
const initialState = {
  selectedFilters: [], // Stores selected filters for status
  labelFilters: [], // Stores selected filters for labels
};

const filterSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    // Adds a status filter if it's not already selected
    addFilter: (state, action) => {
      if (!state.selectedFilters.includes(action.payload)) {
        state.selectedFilters.push(action.payload);
      }
    },

    // Removes a status filter from the selected filters
    removeFilter: (state, action) => {
      state.selectedFilters = state.selectedFilters.filter(
        (filter) => filter !== action.payload
      );
    },

    // Adds a label filter if it's not already selected
    addLabelFilter: (state, action) => {
      if (!state.labelFilters.includes(action.payload)) {
        state.labelFilters.push(action.payload);
      }
    },

    // Removes a label filter from the selected filters
    removeLabelFilter: (state, action) => {
      state.labelFilters = state.labelFilters.filter(
        (filter) => filter !== action.payload
      );
    },

    // Resets both status and label filters
    resetFilters: (state) => {
      state.selectedFilters = [];
      state.labelFilters = [];
    },
  },
});

// Export actions for dispatching in components
export const {
  addFilter,
  removeFilter,
  addLabelFilter,
  removeLabelFilter,
  resetFilters,
} = filterSlice.actions;

// Export reducer to be included in the store
export default filterSlice.reducer;
