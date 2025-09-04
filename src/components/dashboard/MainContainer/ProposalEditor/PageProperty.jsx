import styled from "styled-components";
import * as React from "react";
import Box from "@mui/material/Box";
import Slider from "@mui/material/Slider";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { useState, useEffect } from "react";
import { SketchPicker } from "react-color";
const ColorPickerWrapper = styled.div`
  position: absolute;
  top: 100%;
  left: -3vh;
  z-index: 10000;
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
  margin-left: 2vh;
`;

const ColorRowDiv = styled.div`
  width: 100%;
  background-color: white;
  display: flex;
  flex-direction: row;
  position: relative; // Add this line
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

// New styled component for the color box
const ColorBox = styled.div`
  width: 4vw; // Adjust width as needed
  height: 2.5vh; // Adjust height as needed
  background-color: ${(props) => props.color || "white"};
  border: 1px solid #697484; // Optional border for visibility
  margin-left: 10px; // Space between span and box
  border-radius: 4px;
  position: relative;
  top: -0.3vh;
  left: 17vh;
  z-index: 10; // Ensure it's clickable
  cursor: pointer; // Show it's clickable
`;

const SizeDiv = styled.div`
  display: flex;
  flex-direction: row;
  background-color: white;
  height: 4vh;
  margin-top: 2vh;
`;

const SizeSpan = styled.span`
  font-family: "Roboto";
  font-weight: 400;
  font-size: 12px;
  line-height: 15.23px;
  margin-left: 2vh;
`;

const SizeInputBox = styled(Select)`
  height: 2.8vh;
  width: 10.7vh;
  margin-left: 10px;
  position: relative;
  left: 17vh;
  top: -0.5vh;
  font-size: 7px;
  // Ensure font size is applied
  & .MuiSelect-select {
    font-size: 11px !important;
    padding: 4px 8px !important;
    display: flex;
    align-items: center;
  }
  // Target the dropdown icon
  & .MuiSelect-icon {
    right: -2px; // Move icon to the right
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
  }
`;

const StyledMenuItem = styled(MenuItem)`
  font-size: 6px; // Reduced font size for menu items
  padding: 4px 8px; // Reduced padding
  padding-right: 30px !important;
  font-family: "Roboto";
  font-weight: 400;

  &:hover {
    color: #10898f !important; // Change text color on hover
    background-color: rgba(
      16,
      137,
      143,
      0.1
    ); // Optional: light background on hover
  }
`;

const PositionDiv = styled.div`
  display: flex;
  flex-direction: row;
  background-color: white;
  height: 4vh;
`;

const PositionSpan = styled.span`
  font-family: "Roboto";
  font-weight: 400;
  font-size: 12px;
  line-height: 15.23px;
  margin-left: 2vh;
`;

const RepeatDiv = styled.div`
  display: flex;
  flex-direction: row;
  background-color: white;
  height: 4vh;
  margin-top: 1vh;
`;

const RepeatSpan = styled.span`
  font-family: "Roboto";
  font-weight: 400;
  font-size: 12px;
  line-height: 15.23px;
  margin-left: 2vh;
`;

const PositionInputBox = styled(Select)`
  height: 2.8vh;
  width: 18vh;
  margin-left: 8px;
  position: relative;
  left: 7vh;
  top: 0.2vh;
  font-size: 7px;
  padding-right: 25px;
  font-family: "Roboto";
  font-weight: 400;

  & .MuiSelect-select {
    font-size: 11px !important;
    padding: 4px 8px !important;
    display: flex;
    align-items: center;
  }

  & .MuiSelect-icon {
    right: -2px;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
  }
`;

const RepeatInputBox = styled(Select)`
  height: 2.8vh;
  width: 9vh;
  margin-left: 8px;
  position: relative;
  left: 16.5vh;
  top: 0.4vh;
  font-size: 7px;
  padding-right: 15px;
  font-family: "Roboto";
  font-weight: 400;

  & .MuiSelect-select {
    font-size: 11px !important;
    padding: 4px 8px !important;
    display: flex;
    align-items: center;
  }

  & .MuiSelect-icon {
    right: -2px;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
  }
`;

const PageSizeInputBox = styled(Select)`
  height: 3.6vh;
  width: 34.5vh;
  position: relative;
  top: 0.2vh;
  background-color: #d5d1d1;
  font-size: 7px;
  padding-right: 25px;
  font-family: "Roboto";
  font-weight: 400;

  & .MuiSelect-select {
    display: flex;
    justify-content: space-between;
    font-size: 11px !important;
    padding: 4px 8px !important;
    align-items: center;
  }

  & .MuiSelect-icon {
    right: -2px;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
  }
`;

const PageSizeDiv = styled.div`
  display: flex;
  flex-direction: row;
  background-color: white;
  height: 4vh;
  position: relative;
  bottom: 3vh;
  float: left;
  justify-content: left;
  align-items: left;
`;
const CancelImg=styled.img`
  width: 12px;
  cursor: pointer;
`;

const HeadingContainer=styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 10px;
`;
const PageProperty = ({
  onClose,
  onPageSizeChange,
  pageSizeOption,
  onPositionChange,
  onTextColorChange, 
  onBackgroundColorChange, // New prop

}) => {
  const [sliderValue, setSliderValue] = React.useState(100);
  const [sizeOption, setSizeOption] = useState("Original");
  const [positionOption, setPositionOption] = useState("Top Left"); // New state for position
  const [repeatOption, setRepeatOption] = useState("Yes"); //New State for Repeat
  const [backgroundColor, setBackgroundColor] = useState("#ffffff");
  const [showColorPicker, setShowColorPicker] = useState(false);

  // Handler for color box click
  const handleColorBoxClick = (e) => {
    e.stopPropagation(); // Prevent event from bubbling
    console.log("Color box clicked", !showColorPicker);
    setShowColorPicker((prev) => !prev);
  };

  const handleColorChange = (color) => {
    console.log("Color selected:", color.hex);
    setBackgroundColor(color.hex);
    setShowColorPicker(false);
    if (onTextColorChange) {
      onTextColorChange(color.hex);
    }
    if (onBackgroundColorChange) {
      onBackgroundColorChange(color.hex);
    }
  };
  React.useEffect(() => {
    const handleClickOutside = (event) => {
      if (showColorPicker) {
        setShowColorPicker(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [showColorPicker]);

  // Add handler for page size change
  const handlePageSizeChange = (event) => {
    const newPageSize = event.target.value;
    // Call the prop function to update parent state
    onPageSizeChange(newPageSize);
  };

  const handleSliderChange = (event, newValue) => {
    setSliderValue(newValue);
  };

  const handleSizeChange = (event) => {
    setSizeOption(event.target.value);
  };

  const handlePositionChange = (event) => {
    const newPosition = event.target.value;
    setPositionOption(newPosition);

    // Call the prop function to update parent state
    if (typeof onPositionChange === "function") {
      onPositionChange(newPosition);
    }
  };

  const handleRepeatChange = (event) => {
    setRepeatOption(event.target.value);
  };

  return (
    <>
      <HeadingContainer>
        <Propertyheading>Page properties</Propertyheading>
        <CancelImg src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CancelIcon.svg" onClick={onClose}/>
      </HeadingContainer>

      <PropertySubHeading>Background Color</PropertySubHeading>

      <ColorRowDiv>
        <ColorSpan>Color</ColorSpan>
        <ColorBox color={backgroundColor} onClick={handleColorBoxClick} />

        {showColorPicker && (
          <ColorPickerWrapper>
            <SketchPicker
              color={backgroundColor}
              onChange={handleColorChange}
            />
          </ColorPickerWrapper>
        )}
      </ColorRowDiv>

      <OpacityRowDiv>
        <OpacitySpan>Opacity</OpacitySpan>

        <Box
          sx={{
            position: "relative",
            width: 70,
            left: "3vh", // Adjust horizontal positioning
            top: "-1.1vh",
          }}
        >
          <Slider
            size="small"
            value={sliderValue} // Change from defaultValue to value
            onChange={handleSliderChange}
            aria-label="Small"
            valueLabelDisplay="auto"
            color="#868EA9"
            sx={{
              "& .MuiSlider-thumb": {
                height: 10, // Increase thumb size
                width: 10, // Increase thumb width
                color: "#868ea9",
              },
              "& .MuiSlider-track": {
                height: 6, // Increase track thickness
                color: "#868EA9",
              },
              "& .MuiSlider-rail": {
                height: 4, // Increase rail thickness
                color: "#868EA9",
              },
            }}
          />

          <PercentageBox>{sliderValue}%</PercentageBox>
        </Box>
      </OpacityRowDiv>

      <PropertySubHeading>Background Image</PropertySubHeading>

      <ColorRowDiv>
        <ColorSpan>Color</ColorSpan>
        <ColorBox
          style={{
            zIndex: 1,
          }}
        />{" "}
        {/* Added empty color box */}
      </ColorRowDiv>

      <SizeDiv>
        <SizeSpan>Size</SizeSpan>

        <SizeInputBox
          value={sizeOption}
          onChange={handleSizeChange}
          displayEmpty
          inputProps={{ "aria-label": "Size" }}
        >
          <StyledMenuItem value="Original">Original</StyledMenuItem>
          <StyledMenuItem value="Fill">Fill</StyledMenuItem>
          <StyledMenuItem value="Fit">Fit</StyledMenuItem>
        </SizeInputBox>
      </SizeDiv>

      <PositionDiv>
        <PositionSpan>Position</PositionSpan>

        <PositionInputBox
          value={positionOption}
          onChange={handlePositionChange}
          displayEmpty
          inputProps={{ "aria-label": "Position" }}
        >
          <StyledMenuItem value="Center">Center</StyledMenuItem>
          <StyledMenuItem value="Top Right">Top Right</StyledMenuItem>
          <StyledMenuItem value="Top Left">Top Left</StyledMenuItem>
          <StyledMenuItem value="Top Center">Top Center</StyledMenuItem>
          <StyledMenuItem value="Center Right">Center Right</StyledMenuItem>
          <StyledMenuItem value="Center Left">Center Left</StyledMenuItem>
          <StyledMenuItem value="Center Center">Center Center</StyledMenuItem>
          <StyledMenuItem value="Bottom Right">Bottom Right</StyledMenuItem>
          <StyledMenuItem value="Bottom Left">Bottom Left</StyledMenuItem>
          <StyledMenuItem value="Bottom Center">Bottom Center</StyledMenuItem>
        </PositionInputBox>
      </PositionDiv>

      <RepeatDiv>
        <RepeatSpan>Repeat</RepeatSpan>

        <RepeatInputBox
          value={repeatOption}
          onChange={handleRepeatChange}
          displayEmpty
          inputProps={{ "aria-label": "Yes" }}
        >
          <StyledMenuItem value="Yes">Yes</StyledMenuItem>
          <StyledMenuItem value="No">No</StyledMenuItem>
        </RepeatInputBox>
      </RepeatDiv>

      <OpacityRowDiv>
        <OpacitySpan>Opacity</OpacitySpan>

        <Box
          sx={{
            position: "relative",
            width: 70,
            left: "3vh", // Adjust horizontal positioning
            top: "-1.1vh",
          }}
        >
          <Slider
            size="small"
            value={sliderValue} // Change from defaultValue to value
            onChange={handleSliderChange}
            aria-label="Small"
            valueLabelDisplay="auto"
            color="#868EA9"
            sx={{
              "& .MuiSlider-thumb": {
                height: 10, // Increase thumb size
                width: 10, // Increase thumb width
                color: "#868ea9",
              },
              "& .MuiSlider-track": {
                height: 6, // Increase track thickness
                color: "#868EA9",
              },
              "& .MuiSlider-rail": {
                height: 4, // Increase rail thickness
                color: "#868EA9",
              },
            }}
          />

          <PercentageBox>{sliderValue}%</PercentageBox>
        </Box>
      </OpacityRowDiv>

      <PropertySubHeading
        style={{
          position: "relative",
          top: "-2vh",
        }}
      >
        Page Size
      </PropertySubHeading>

      <PageSizeDiv>
        <PageSizeInputBox
          value={pageSizeOption}
          onChange={handlePageSizeChange}
          displayEmpty
          inputProps={{ "aria-label": "Page Size" }}
        >
          <StyledMenuItem
            value="A4"
            sx={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <span>A4</span>
            <span>8.3 inch 11.7 inch</span>
          </StyledMenuItem>
          <StyledMenuItem
            value="Portrait"
            sx={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <span>Portrait</span>
            <span>9x16 inch</span>
          </StyledMenuItem>
          <StyledMenuItem
            value="WideScreen"
            sx={{
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <span>WideScreen</span>
            <span>9x16 inch</span>
          </StyledMenuItem>
        </PageSizeInputBox>
      </PageSizeDiv>
    </>
  );
};

export default PageProperty;
