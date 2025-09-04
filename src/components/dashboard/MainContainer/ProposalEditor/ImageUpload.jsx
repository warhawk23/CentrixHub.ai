import React, { useState, useEffect } from "react";
import styled from "styled-components";

const Placeholder = styled.div`
  height: 16vh;
  color: #5d5d5d;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  cursor: pointer;
  text-align: center;
  background-color: #ececec;
  border: 1px solid #ececec;
`;

const StyledInput = styled.input`
  opacity: 0;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  cursor: pointer;
`;

const ChooseFileText = styled.span`
  margin-bottom: 12px;
`;

const FileDetails = styled.div`
  display: flex;
  align-items: center;
  height: 18vh;
`;

const Thumbnail = styled.img`
  width: 100%;
  height: 100%;
  margin-right: 8px;
  object-fit: cover;
`;

// ImageUpload Component
const ImageUpload = ({
  filePreview,
  index,
  isCut,
  value,
  isCopied
}) => {
  // const filePreview = useSelector((state)=>state.file.filePreview)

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
          <span>Click to upload an image</span>
        </>
      ) : (
        
        <FileDetails>
          { <Thumbnail src={filePreview[index] || value || ""} alt="Preview1" />}
        </FileDetails>
      )}
    </Placeholder>
    )
    :isCut?
    (<Placeholder hasFile={!!filePreview}>
      {!(filePreview[index] || value)? (
        <>
          <ChooseFileText hasFile={!!filePreview}><img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ImageUploadIcon.svg" alt="Upload Img" /></ChooseFileText>
          <span>Click to upload an image</span>
        </>
      ) : (
        
        <FileDetails>
          { <Thumbnail src={filePreview[index] || value || ""} alt="Preview1" />}
        </FileDetails>
      )}
    </Placeholder>)
    :(<Placeholder hasFile={!!filePreview}>
      {!filePreview[index]? (
        <>
          <ChooseFileText hasFile={!!filePreview}><img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ImageUploadIcon.svg" alt="Upload Img" /></ChooseFileText>
          <span>Click to upload an image</span>
        </>
      ) : (
        
        <FileDetails>
          { <Thumbnail src={filePreview[index]} alt="Preview1" />}
        </FileDetails>
      )}
    </Placeholder>)
    }  
    </>
  );
};

export default ImageUpload;
