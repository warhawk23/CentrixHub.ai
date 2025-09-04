import React, { useState } from "react";
import styled from "styled-components";
import { ChromePicker } from "react-color";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  font-family: 'Roboto';
`;
const ButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 80px;
`;
const Img = styled.img`
  padding: 5px;
  cursor: pointer;
`;
const TopContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-block: 8px;
`;
const ResetButton = styled.div`
  color: rgba(92, 87, 90, 1);
  font-size: 14px;
  font-weight: 500;
  background-color: rgba(242, 244, 247, 1);
  border: 0.5px solid rgba(238, 237, 237, 1);
  padding: 2px 5px;
  border-radius: 5px;
  cursor: pointer;
`;
const SaveButton = styled.div`
  background-color: rgba(16, 137, 143, 1);
  font-size: 14px;
  font-weight: 500;
  color: white;
  border: 0.5px solid rgba(238, 237, 237, 1);
  padding: 2px 5px;
  border-radius: 5px;
  cursor: pointer;
`;
const Title = styled.span`
  font-size: 14px;
  font-weight: 500;
`;
const Span = styled.span`
  font-size: 11px;
  font-weight: 400;
  padding-block: 3px;
  color: rgba(148, 148, 148, 1);
`;
const ColorInput = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px;
  border: 0.3px solid rgba(0, 0, 0, 0.12);
  border-radius: 8px;
  background: #f8f9fa;
  cursor: pointer;
  position: relative;
`;
const ColorPreview = styled.div`
  width: 20px;
  height: 20px;
  border: 0.5px solid rgba(87, 98, 114, 1);
  border-radius: 3px;
  background: ${(props) => props.color};
`;
const ColorText = styled.span`
  font-size: 11px;
  font-weight: 400;
  color: rgba(4, 4, 4, 1);
`;
const PickerContainer = styled.div`
  position: absolute;
  top: 40px;
  left: 0;
  z-index: 1;
`;
export default function ColorPaletteSidebar() {
  const [bgColor, setBgColor] = useState("#ffffff");
  const [textColor, setTextColor] = useState("#000000");
  const [primaryColor, setPrimaryColor] = useState("#10898F");
  const [secondaryColor, setSecondaryColor] = useState("#C72C88");
  const [pickerVisible, setPickerVisible] = useState(null);
  const [showPrimaryColorPicker, setShowPrimaryColorPicker] = useState(false);
  const [showSecondaryColorPicker, setShowSecondaryColorPicker] = useState(false);
  return (
    <Container>
      <TopContainer>
        <Title>Color Palette</Title>
      </TopContainer>
      <Span>Choose and personalize colors to match your brand identity</Span>
      <TopContainer>
        <Title>Primary Color</Title>
        <Img src={showPrimaryColorPicker ? "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/MinusIcon.svg" : "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PlusIcon.svg"} 
             alt="toggle icon" 
             onClick={() => setShowPrimaryColorPicker(!showPrimaryColorPicker)} 
        />
      </TopContainer>
      {showPrimaryColorPicker && <TopContainer>
        <ColorInput onClick={() => setPickerVisible(pickerVisible === 'primary' ? null : 'primary')}>
        <ColorPreview color={primaryColor} />
        <ColorText>{primaryColor.replace("#", "").toUpperCase()}</ColorText>
        {pickerVisible === 'primary' && (
          <PickerContainer>
            <ChromePicker color={primaryColor} onChange={(c) => setPrimaryColor(c.hex)} />
          </PickerContainer>
        )}
      </ColorInput>
      </TopContainer>}
      <TopContainer>
        <Title>Secondary Color</Title>
        <Img src={showSecondaryColorPicker ? "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/MinusIcon.svg" : "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PlusIcon.svg"} 
             alt="toggle icon" 
             onClick={() => setShowSecondaryColorPicker(!showSecondaryColorPicker)} 
        />
      </TopContainer>
      {showSecondaryColorPicker && <TopContainer>
        <ColorInput onClick={() => setPickerVisible(pickerVisible === 'secondary' ? null : 'secondary')}>
        <ColorPreview color={secondaryColor} />
        <ColorText>{secondaryColor.replace("#", "").toUpperCase()}</ColorText>
        {pickerVisible === 'secondary' && (
          <PickerContainer>
            <ChromePicker color={secondaryColor} onChange={(c) => setSecondaryColor(c.hex)} />
          </PickerContainer>
        )}
      </ColorInput>
      </TopContainer>}
      <TopContainer>
        <Title>Background Color</Title>
      </TopContainer>
      <TopContainer>
        <ColorInput onClick={() => setPickerVisible(pickerVisible === 'bg' ? null : 'bg')}>
          <ColorPreview color={bgColor} />
          <ColorText>{bgColor.replace("#", "").toUpperCase()}</ColorText>
          {pickerVisible === 'bg' && (
            <PickerContainer>
              <ChromePicker color={bgColor} onChange={(c) => setBgColor(c.hex)} />
            </PickerContainer>
          )}
        </ColorInput>
      </TopContainer>
      <TopContainer>
        <Title>Text Color</Title>
      </TopContainer>
      <TopContainer>
        <ColorInput onClick={() => setPickerVisible(pickerVisible === 'text' ? null : 'text')}>
          <ColorPreview color={textColor} />
          <ColorText>{textColor.replace("#", "").toUpperCase()}</ColorText>
          {pickerVisible === 'text' && (
            <PickerContainer>
              <ChromePicker color={textColor} onChange={(c) => setTextColor(c.hex)} />
            </PickerContainer>
          )}
        </ColorInput>
      </TopContainer>
      <Span>Press the Reset button to reset your color preferences.</Span>
      <Span>Press Save to ensure your color palette is saved.</Span>
      <ButtonContainer>
        <ResetButton onClick={() => { setBgColor("#ffffff"); setTextColor("#000000"); setPrimaryColor("#10898F"); setSecondaryColor("#C72C88"); }}>Reset</ResetButton>
        <SaveButton>Save</SaveButton>
      </ButtonContainer>
    </Container>
  );
}
