import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    properties: [],
    selectedShapeOpacity: null,
    selectedShapeStroke: true,
    selectedShapeStrokeColor: '#000000'
};

const shapePropertiesSlice = createSlice({
    name: "shapeProperties",
    initialState,
    reducers: {
        setOpacity(state, action) {
            const { id, value } = action.payload;

            state.selectedShapeOpacity = value;

            const existingShape = state.properties.find(shape => shape.id === id);
            if (existingShape) {
                existingShape.opacity = value;
            } else {
                state.properties.push({ id, opacity: value, stroke: true, strokeColor:'#000000' });
            }
        }, 
        setStroke(state, action) {
            const { id, value } = action.payload;

            state.selectedShapeStroke= value;

            const existingShape = state.properties.find(shape => shape.id === id);
            if (existingShape) {
                existingShape.stroke = value;
            } else {
                state.properties.push({ id, stroke: value, opacity: 100, strokeColor:'#000000'  });
            }
        },
        setStrokeColor(state, action) {
            const { id, value } = action.payload;

            state.selectedShapeStrokeColor = value;

            const existingShape = state.properties.find(shape => shape.id === id);
            if (existingShape) {
                existingShape.strokeColor = value;
            } else {
                state.properties.push({ id,  strokeColor:value ,stroke: true, opacity: 100});
            }
        },
        setSelectedShapeProperties(state, action) {
            const shape = state.properties.find(shape => shape.id === action.payload);
            state.selectedShapeOpacity = shape ? shape.opacity : 100;
            state.selectedShapeStroke = shape ? shape.stroke : true;
            state.selectedShapeStrokeColor = shape ? shape.strokeColor : '#000000';
        }
    }
});

export const { setOpacity, setStroke,setStrokeColor, setSelectedShapeProperties } = shapePropertiesSlice.actions;
export default shapePropertiesSlice.reducer;
