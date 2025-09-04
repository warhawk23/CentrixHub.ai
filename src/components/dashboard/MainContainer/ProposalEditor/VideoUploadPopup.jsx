import React from "react";
import { useDispatch } from "react-redux";
import styled from "styled-components";

const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
`;

const PopupContainer = styled.div`
  background-color: white;
  width: 400px;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.1);
  position: relative;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
`;

const Title = styled.h2`
  font-size: 20px;
  font-weight: 600;
  margin: 0;
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #6b6b6b;
  cursor: pointer;
  &:hover {
    color: #000;
  }
`;

const Description = styled.p`
  color: #6b6b6b;
  font-size: 14px;
`;

const InputField = styled.input`
  width: 93%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  margin-top: 8px;
  font-size: 14px;
  &:focus {
    outline: 0.5px solid #10898f; /* Show outline when the input is focused */
  }
`;

const SmallText = styled.p`
  font-size: 12px;
  color: #aaa;
  margin-top: 8px;
`;

const Footer = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
  gap: 10px;
`;

const CancelButton = styled.button`
  background: none;
  border: none;
  color: #6b6b6b;
  font-size: 14px;
  cursor: pointer;
  &:hover {
    color: #000;
  }
`;

const AddButton = styled.button`
  background-color: #008080;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  &:hover {
    background-color: #006666;
  }
`;

const VideoUploadPopup = ({
  setIsVideoPopup,
  setVideoUrl,
  videoUrl,
  indexValue,
}) => {
  const handleUrlChange = (value) => {
    setVideoUrl((prevValue) => {
      const newValue = [...prevValue];
      newValue[indexValue] = value; // Update the specific value at the given index
      return newValue;
    });
  };
  const handleAddVideo = () => {
    setIsVideoPopup(false);
  };
  const handleCancelVideo = () => {
    setVideoUrl((prevValue) => {
      const newValue = [...prevValue];
      newValue[indexValue] = ""; // Update the specific value at the given index
      return newValue;
    });
    setIsVideoPopup(false);
  };
  const closeVideoPopup = () => {
    setIsVideoPopup(false);
  };

  return (
    <Overlay>
      <PopupContainer>
        {/* Header */}
        <Header>
          <Title>Add video</Title>
          <CloseButton onClick={closeVideoPopup}>&times;</CloseButton>
        </Header>

        {/* Content */}
        <Description>
          Paste a video URL to embed it in your document.
        </Description>
        <InputField
          type="url"
          value={videoUrl[indexValue]}
          onChange={(e) => handleUrlChange(e.target.value)}
          placeholder="https://"
        />
        <SmallText>Paste your video link here</SmallText>

        {/* Footer */}
        <Footer>
          <CancelButton onClick={handleCancelVideo}>Cancel</CancelButton>
          <AddButton onClick={handleAddVideo}>Add video</AddButton>
        </Footer>
      </PopupContainer>
    </Overlay>
  );
};

export default VideoUploadPopup;
