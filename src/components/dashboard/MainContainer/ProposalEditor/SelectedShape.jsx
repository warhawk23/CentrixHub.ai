import styled from "styled-components";
import * as React from "react";
import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import Switch from "@mui/material/Switch";
import { SketchPicker } from "react-color";
import { useDispatch, useSelector } from "react-redux";
import { setOpacity, setStroke, setStrokeColor } from "../../../../store/shapeProperties";

// Styled Components
const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  margin-left: 2vh;
  position: relative;
  top: 2vh;
`;

const Icon = styled.img`
  width: 16px;
  height: 16px;
  margin-right: 8px;
`;

const Propertyheading = styled.h1`
  font-family: "Roboto";
  font-weight: 500;
  font-size: 14px;
  position: relative;
`;

const PropertySubHeading = styled.p`
  font-family: "Roboto";
  font-weight: 400;
  font-size: 12px;
  line-height: 15.23px;
  color: #697484;
  margin-left: 4vh;
`;

const ColorRowDiv = styled.div`
  width: 100%;
  background-color: white;
  display: flex;
  flex-direction: row;
`;

const ColorSpan = styled.span`
  font-family: "Roboto";
  font-weight: 400;
  font-size: 12px;
  line-height: 15.23px;
  margin-left: 2vh;
`;

const OpacityRowDiv = styled.div`
  display: flex;
  flex-direction: row;
  background-color: white;
  height: 4vh;
  margin-top: 2vh;
`;

const OpacitySpan = styled.span`
  font-family: "Roboto";
  font-weight: 400;
  font-size: 12px;
  line-height: 15.23px;
  margin-left: 2vh;
`;

const PercentageBox = styled.div`
  width: 6vh;
  height: 3vh;
  border: 1px solid #868ea9;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 10px;
  border-radius: 4px;
  font-size: 12px;
  position: relative;
  left: 14vh;
  top: -4.6vh;
`;

const StrokeDiv = styled.div`
  background-color: white;
  display: flex;
  justify-content: space-between;
`;

const StrokeSpan = styled.span`
  font-family: "Roboto";
  font-weight: 400;
  font-size: 12px;
  line-height: 15.23px;
  margin-left: 2vh;
  position: relative;
  top: 1.8vh;
`;

const StrokeColorDiv = styled.div`
  display: flex;
  justify-content: space-between;
  background-color: white;
  height: 6vh;
  position: relative;
`;

const StrokeColorSpan = styled.span`
  font-family: "Roboto";
  font-weight: 400;
  font-size: 12px;
  line-height: 15.23px;
  margin-left: 2vh;
  position: relative;
  top: 1vh;
`;

const ActionsDiv = styled.div`
  display: flex;
  flex-direction: column;
  background-color: white;
`;

const Actionspan = styled.span`
  font-family: "Roboto";
  font-weight: 400;
  font-size: 12px;
  line-height: 15.23px;
  color: #697484;
  margin-left: 2vh;
`;

const DuplicateSpan = styled.span`
  font-family: "Roboto";
  font-size: 12px;
  font-weight: 400;
  line-height: 15.23px;
  margin-left: 2vh;
`;

const DeleteSpan = styled.span`
  font-family: "Roboto";
  font-size: 12px;
  font-weight: 400;
  line-height: 15.23px;
  margin-left: 2vh;
`;

const ColorBox = styled.div`
  width: 4vw;
  height: 2.5vh;
  background-color: ${(props) => props.color || "white"};
  border: 1px solid #697484;
  border-radius: 4px;
  position: relative;
  cursor: pointer;
`;

const CancelImg = styled.img`
  width: 12px;
  cursor: pointer;
`;

const HeadingContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 10px;
`;

const ColorPickerWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  z-index: 10000;
`;

// Main Component
const SelectedShape = ({ onClose, shape }) => {
  const selectedShapeOpacity = useSelector((state) => state.shapeProperties.selectedShapeOpacity);
  const selectedShapeStroke = useSelector((state) => state.shapeProperties.selectedShapeStroke);
  const selectedShapeStrokeColor = useSelector((state) => state.shapeProperties.selectedShapeStrokeColor);
  const [sliderValue, setSliderValue] = useState(selectedShapeOpacity);
  const [isStrokeChecked, setIsStrokeChecked] = useState(selectedShapeStroke);
  const [strokeColor, setStrokeColorHere] = useState(selectedShapeStrokeColor);
  const [showColorPicker, setShowColorPicker] = useState(false);
  const dispatch = useDispatch();

  const handleSliderChange = (event, newValue) => {
    setSliderValue(newValue);
    dispatch(setOpacity({ value: newValue, id: shape.id }));
  };

  const handleStrokeSwitchChange = (event) => {
    const newValue = event.target.checked;
    setIsStrokeChecked(newValue);
    dispatch(setStroke({ value: newValue, id: shape.id }));
  };

  const handleColorChange = (color) => {
    setStrokeColorHere(color.hex);
    dispatch(setStrokeColor({ value: color.hex, id: shape.id }));
    setShowColorPicker(false);
  };

  const handleColorBoxClick = (e) => {
    e.stopPropagation();
    setShowColorPicker(true);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showColorPicker && !event.target.closest(".color-picker-wrapper")) {
        setShowColorPicker(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showColorPicker]);

  useEffect(() => {
    setSliderValue(selectedShapeOpacity);
  }, [selectedShapeOpacity]);

  useEffect(() => {
    setIsStrokeChecked(selectedShapeStroke);
  }, [selectedShapeStroke]);

  useEffect(() => {
    setIsStrokeChecked(selectedShapeStrokeColor);
  }, [selectedShapeStrokeColor]);

  return (
    <>
      <HeadingContainer>
        <Propertyheading>Properties</Propertyheading>
        <CancelImg src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CancelIcon.svg" onClick={onClose} />
      </HeadingContainer>
      <PropertySubHeading>Background Color</PropertySubHeading>

      <StrokeColorDiv>
        <ColorSpan>Color</ColorSpan>
        <ColorBox color='#ffffff' onClick={handleColorBoxClick} />
        
      </StrokeColorDiv>

      <OpacityRowDiv>
        <OpacitySpan>Opacity</OpacitySpan>
        <Box sx={{ position: "relative", width: 70, left: "3vh", top: "-1.1vh" }}>
          <Slider
            size="small"
            value={sliderValue}
            onChange={handleSliderChange}
            aria-label="Small"
            valueLabelDisplay="auto"
            color="#868EA9"
            sx={{
              "& .MuiSlider-thumb": {
                height: 10,
                width: 10,
                color: "#868ea9",
              },
              "& .MuiSlider-track": {
                height: 6,
                color: "#868EA9",
              },
              "& .MuiSlider-rail": {
                height: 4,
                color: "#868EA9",
              },
            }}
          />
          <PercentageBox>{selectedShapeOpacity}%</PercentageBox>
        </Box>
      </OpacityRowDiv>

      <StrokeDiv>
        <StrokeSpan>Stroke</StrokeSpan>
        <div style={{ display: "flex", float: "right" }}>
          <Switch
            checked={isStrokeChecked}
            onChange={handleStrokeSwitchChange}
            sx={{
              "& .MuiSwitch-root": {
                width: "7px",
                height: "7px",
              },
              "& .MuiSwitch-track": {
                backgroundColor: "#868EA9",
                opacity: 0.7,
                height: 15,
                borderRadius: 3,
              },
              "& .MuiSwitch-thumb": {
                width: 13,
                height: 14,
                backgroundColor: "white",
                position: "relative",
                top: "0.5vh",
                left: "0.5vh",
              },
              "&.Mui-checked": {
                "& .MuiSwitch-thumb": {
                  backgroundColor: "white",
                },
                "& .MuiSwitch-track": {
                  backgroundColor: "primary.main",
                },
              },
            }}
          />
        </div>
      </StrokeDiv>

      <StrokeColorDiv>
          <ColorSpan>Stroke Color</ColorSpan>
          <ColorBox color={strokeColor} onClick={handleColorBoxClick} />
        {showColorPicker && (
          <ColorPickerWrapper className="color-picker-wrapper">
            <SketchPicker color={strokeColor} onChange={handleColorChange} />
          </ColorPickerWrapper>
        )}
      </StrokeColorDiv>

      <ActionsDiv>
        <Actionspan>Actions</Actionspan>
        <IconWrapper>
          <Icon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Duplicate.svg" alt="Duplicate" />
          <DuplicateSpan>Duplicate</DuplicateSpan>
        </IconWrapper>
        <IconWrapper>
          <Icon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Delete-icon.svg" alt="Delete" />
          <DeleteSpan>Delete</DeleteSpan>
        </IconWrapper>
      </ActionsDiv>
    </>
  );
};

export default SelectedShape;