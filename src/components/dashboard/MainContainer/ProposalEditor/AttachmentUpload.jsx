import styled from 'styled-components';
import React, { useState, useRef } from 'react';

const PopupOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const PopupContainer = styled.div`
  background-color: white;
  padding: 20px;
  border-radius: 10px;
  width: 43vw;
  height: 50vh;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
`;

const FileInput = styled.input`
  display: none;
`;

const FileLabel = styled.label`
  display: flex;
  padding: 4px 6px 4px 6px;
  border: 2px dashed #697077;
  border-radius: 4px;
  text-align: start;
  font-size: small;
  color: #10898f;
  position: relative;
  width: 23vw;
  height: 7vh;
`;          

const FileHeading = styled.h2`
  font-family: 'Roboto';
  font-weight: 500;
  font-size: 14px;
`;

const LeftSection = styled.div`
  width: 20%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 20px;
  background-color: white;
  float: left;
  margin-top: 1vh;
  height: 42vh;
  overflow: hidden;
`;

const RightSection = styled.div`
  width: 80%;
  display: flex;
  flex-direction: column;
`;

const IconContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
  position: relative;
  left: -6vh;
`;

const IconWrapper = styled.div`
  width: 40px;
  height: 40px;
`;

const IconImage = styled.img`
  width: 70%;
  height: 70%;
  object-fit: contain;
`;

const SelectButton = styled.button`
  font-family: 'Roboto';
  color: white;
  background-color: #10898f;
  font-size: 11px;
  line-height: 14.06px;
  width: 7vw;
  height: 5vh;
  margin-top: 2vh;
  margin-left: -7vh;
  border-radius: 3px;
  border: none;
  cursor: pointer;
`;

const AttachmentUpload = ({ item, onClose, onUpload }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploadStatus, setUploadStatus] = useState('initial'); // 'initial', 'complete', 'error'
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setUploadStatus('complete'); // Simulate a successful upload
    }
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const renderUploadContent = () => {
    switch (uploadStatus) {
      case 'initial':
        return (
          <FileLabel 
            htmlFor="fileUpload"
            onClick={triggerFileInput}
          >
            <div>
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/tabler_drag-drop.svg" alt="drag and drop" height={22} />
            </div>
            <div style={{ paddingLeft: '6px' }}>
              <div>Drag & drop your files here</div>
              <div style={{ color: '#697077', fontSize: 'xx-small' }}>
                Supported files: PDF, Word, JPG, PNG, Powerpoint
              </div>
            </div>
          </FileLabel>
        );
      case 'complete':
        return (
          <div style={{ textAlign: 'center' }}>
            <div>File selected: {selectedFile.name}</div>
          </div>
        );
      case 'error':
        return (
          <div style={{ textAlign: 'center', color: 'red' }}>
            Upload failed. Please try again.
            <SelectButton onClick={triggerFileInput}>Try Again</SelectButton>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <PopupOverlay onClick={onClose}>
      <PopupContainer onClick={(e) => e.stopPropagation()}>
        <FileInput 
          type="file" 
          id="fileUpload" 
          ref={fileInputRef}
          onChange={handleFileChange}
          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.ppt,.pptx"
        />
        <div>
          <FileHeading>Upload File</FileHeading>
          <LeftSection>
            <IconContainer>
              <IconWrapper>
                <IconImage src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Upload-Icon.svg" alt="Upload Icon" />
              </IconWrapper>
              <IconWrapper>
                <IconImage src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Drive-Icon.svg" alt="Drive Icon" />
              </IconWrapper>
              <IconWrapper>
                <IconImage src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Random-Icon.svg" alt="Random Icon" />
              </IconWrapper>
              <IconWrapper>
                <IconImage src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Box-Icon.svg" alt="Box Icon" />
              </IconWrapper>
              <IconWrapper>
                <IconImage src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Cloud-Icon.svg" alt="Cloud Icon" />
              </IconWrapper>
            </IconContainer>
          </LeftSection>
        </div>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
          position: 'relative',
          top: '11vh',
          left: '-7vh'
        }}>
          {renderUploadContent()}
          {uploadStatus === 'initial' && (
            <SelectButton onClick={triggerFileInput}>Select File</SelectButton>
          )}
        </div>
      </PopupContainer>
    </PopupOverlay>
  );
};

export default AttachmentUpload;