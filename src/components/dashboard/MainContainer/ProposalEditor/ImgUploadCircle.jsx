import React, { useState, useEffect } from "react";
import styled from "styled-components";

const Placeholder = styled.div`
  width: 100%;
  height: 100%;
  color: #5d5d5d;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  cursor: pointer;
  text-align: center;
  background-color: #ececec;
  border: 1px solid #ececec;
  border-radius: 50%; /* Make it circular */
  overflow: hidden;
`;

const ChooseFileText = styled.span`
  margin-bottom: 12px;
`;

const FileDetails = styled.div`
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
`;

const Thumbnail = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 50%; /* Ensure image stays circular */
  object-fit: cover;
`;

const ImgUploadCircle = ({
  placeholder = "Click to upload an image ",
  index,
  filePreview,
  isCut,
  value,
  isCopied
}) => {

  useEffect(() => {
        return () => {
          if (filePreview) {
            URL.revokeObjectURL(filePreview[index]);
          }
        };
      }, [filePreview]);



  return (
    <>
    {isCopied ? (
      <Placeholder hasFile={!!filePreview}>
      {!(filePreview[index] || value)? (
        <>
          <ChooseFileText hasFile={!!filePreview}><img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ImageUploadIcon.svg" alt="Upload Img" /></ChooseFileText>
          <span>{placeholder}</span>
        </>
      ) : (
        
        <FileDetails>
          { <Thumbnail src={filePreview[index] || value || ""} alt="Preview" />}
        </FileDetails>
      )}
    </Placeholder>
    )
    :isCut?
    (<Placeholder hasFile={!!filePreview}>
      {!(filePreview[index] || value)? (
        <>
          <ChooseFileText hasFile={!!filePreview}><img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ImageUploadIcon.svg" alt="Upload Img" /></ChooseFileText>
          <span>{placeholder}</span>
        </>
      ) : (
        
        <FileDetails>
          { <Thumbnail src={filePreview[index] || value || ""} alt="Preview" />}
        </FileDetails>
      )}
    </Placeholder>)
    :(<Placeholder hasFile={!!filePreview}>
      {!filePreview[index] ? (
        <>
          <ChooseFileText hasFile={!!filePreview}>
            <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ImageUploadIcon.svg" alt="Upload Img"  />
          </ChooseFileText>
          <span>{placeholder}</span>
        </>
      ) : (
        <FileDetails>
           <Thumbnail src={filePreview[index]} alt="Preview" />
        </FileDetails>
      )}
    </Placeholder>)
    }
    </>
    );
};

export default ImgUploadCircle;
