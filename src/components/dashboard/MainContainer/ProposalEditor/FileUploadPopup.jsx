import React, { useRef, useState } from "react";
import styled from "styled-components";
import { FiX } from "react-icons/fi";
import { Button } from "@mui/material";

const PopupContainer = styled.div`
  background: #ffffff;
  width: 600px;
  height: 350px;
  display: flex;
  flex-direction: column;
  border-radius: 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  position: relative;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 20px;
  font-weight: 500;
  padding: 16px 24px;
`;

const CloseIcon = styled(FiX)`
  cursor: pointer;
  color: #666;
  font-size: 24px;
`;

const ContentWrapper = styled.div`
  display: flex;
  flex: 1;
`;

const Sidebar = styled.div`
  width: 60px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12px 0;
  gap: 16px;
`;

const SidebarIcon = styled.div`
  background-color: ${({ active }) => (active ? "#f2f2f2" : "")};
  padding: 6px;
  cursor: pointer;
  border-radius: 4px;
`;

const ContentContainer = styled.div`
  padding: 24px;
  padding-top: 0px;
  transform: translateY(-10px);
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  p {
    color: #7e7e7e;
    font-size: small;
  }
  Button {
    margin-top: 8px;
  }
`;

const SelectFileButton = styled.button`
  margin-top: 8px;
  padding: 8px 20px;
  background-color: #10898f;
  color: white;
  border: none;
  border-radius: 4px;
  width: 124px;
  cursor: pointer;
  &:hover {
    background-color: #115a5e;
  }
`;
const FileDrop = styled.div`
  display: flex;
  padding: 8px 6px;
  border: 2px dashed #697077;
  border-radius: 6px;
  text-align: start;
  font-size: small;
  font-weight: 500;
  color: #10898f;
  width: 264px;
`;
const ContentDiv = styled.div`
  font-size: medium;
`;

const FileUploadPopup = ({
  setIsPopupOpen,
  filePreview,
  setFilePreview,
  indexValue,
}) => {
  const [activeTab, setActiveTab] = useState("upload");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const closePopup = () => {
    // if(!filePreview[indexValue]){
    //   setIsPopupOpen(false)
    // }else{
    //   filePreview[indexValue]=undefined;
    //   }
    setIsPopupOpen(false);
  };

  const handleSelectFile = () => {
    if (filePreview[indexValue]) {
      setIsPopupOpen(false);
    } else {
      fileInputRef.current.click();
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files[0];
    if (files) {
      handleFilePreview(files);
    }
  };

  const handleFilePreview = (file) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFilePreview((prevValue) => {
          const newValue = [...prevValue];
          newValue[indexValue] = reader.result; // Update the specific value at the given index
          return newValue;
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFilePreview(file);
    }
  };
  console.log("file preview", filePreview);

  return (
    <PopupContainer>
      <Header>
        <span>Upload file</span>
        <CloseIcon onClick={closePopup} />
      </Header>
      <ContentWrapper>
        <Sidebar>
          <SidebarIcon
            active={activeTab === "upload"}
            onClick={() => setActiveTab("upload")}
          >
            {activeTab === "upload" ? (
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/uploadFile.svg" alt="upload file" />
            ) : (
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/greyUpload.svg" alt="greyUpload" />
            )}
          </SidebarIcon>
          <SidebarIcon
            active={activeTab === "drive"}
            onClick={() => setActiveTab("drive")}
          >
            {activeTab === "drive" ? (
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Drive-Icon.svg" alt="Drive Icon" />
            ) : (
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/greyDrive.svg" alt="greyDrive" />
            )}
          </SidebarIcon>
          <SidebarIcon
            active={activeTab === "dropBox"}
            onClick={() => setActiveTab("dropBox")}
          >
            {activeTab === "dropBox" ? (
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dropboxIcon.svg" alt="Drop Box" />
            ) : (
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/greydropBox.svg" alt="greydropBox" />
            )}
          </SidebarIcon>
          <SidebarIcon
            active={activeTab === "Box"}
            onClick={() => setActiveTab("Box")}
          >
            {activeTab === "Box" ? (
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/logos_box.svg" alt="Box" />
            ) : (
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/greyBox.svg" alt="greyBox" />
            )}
          </SidebarIcon>
          <SidebarIcon
            active={activeTab === "oneDrive"}
            onClick={() => setActiveTab("oneDrive")}
          >
            {activeTab === "oneDrive" ? (
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/oneDrive.svg" alt="one Drive" />
            ) : (
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/greyOneDrive.svg" alt="greyOneDrive" />
            )}
          </SidebarIcon>
        </Sidebar>
        {activeTab === "upload" ? (
          <ContentContainer>
            {!filePreview[indexValue] ? (
              <FileDrop
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={handleSelectFile}
                style={{ borderColor: isDragging ? "#10898f" : "#697484" }}
              >
                <div style={{ padding: "0px 8px" }}>
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/tabler_drag-drop.svg" alt="drag and drop" height={22} />
                </div>
                <div style={{ paddingLeft: "6px" }}>
                  <div style={{ paddingBottom: "4px" }}>
                    Drag & drop your files here
                  </div>
                  <div style={{ color: "#697077", fontSize: "xx-small" }}>
                    Supported files: PDF, Word, JPG, PNG, Powerpoint
                  </div>
                </div>
              </FileDrop>
            ) : (
              <div style={{ marginTop: "10px" }}>
                <img
                  src={filePreview[indexValue]}
                  alt="Preview"
                  style={{ maxWidth: "100%", maxHeight: "150px" }}
                />
              </div>
            )}
            <input
              style={{ display: "none" }}
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
            />

            <SelectFileButton onClick={handleSelectFile}>
              {!filePreview[indexValue] ? "Select file" : "Done"}
            </SelectFileButton>
          </ContentContainer>
        ) : activeTab === "drive" ? (
          <>
            <ContentContainer>
              <h2>Upload a file from Google Drive</h2>
              <ContentDiv>Get files from your Google account.</ContentDiv>
              <ContentDiv>We play nice. You just need to login.</ContentDiv>
              <Button
                variant="contained"
                size="large"
                sx={{
                  backgroundColor: "#5d5d5d",
                  textTransform: "none",
                  color: "#ffffff",
                  "&:hover": {
                    backgroundColor: "#4a4a4a", // Slightly darker shade or same as original for no visual change
                  },
                }}
              >
                Connect to Google Drive
              </Button>

              <p>
                We will open a new page to connect your google Drive account.
              </p>
            </ContentContainer>
          </>
        ) : (
          <ContentContainer></ContentContainer>
        )}
      </ContentWrapper>
    </PopupContainer>
  );
};

export default FileUploadPopup;
