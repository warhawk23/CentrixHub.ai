import React, { useState, useEffect } from "react";
import styled from "styled-components";

const Placeholder = styled.div`
  width: 120%;
  height: 100%;
  color: #5d5d5d;
  display: flex;
  align-items: center;
  font-size: small;
  justify-content: center;
  flex-direction: column;
  cursor: pointer;
  text-align: center;
  background-color: #ececec;
  border: 1px solid #ececec;
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%); /* Triangle shape */
`;

const ChooseFileText = styled.span`
  margin: 28px 0px 6px 0px;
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
  object-fit: cover;
  clip-path: polygon(50% 0%, 0% 100%, 100% 100%); /* Ensure image stays triangular */
`;

const ImgUploadTriangle = ({
  filePreview,
  index,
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
          <div style={{width:'90px'}}>Click to upload an image</div>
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
          <div style={{width:'90px'}}>Click to upload an image</div>
          </>
      ) : (
        
        <FileDetails>
          { <Thumbnail src={filePreview[index] || value || ""} alt="Preview" />}
        </FileDetails>
      )}
    </Placeholder>)
    :(
      <Placeholder hasFile={!!filePreview}>
        {!filePreview[index]  ? (
          <>
            <ChooseFileText hasFile={!!filePreview}>
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ImageUploadIcon.svg" alt="Upload Img"/>
            </ChooseFileText>
            <div style={{width:'90px'}}>Click to upload an image</div>
          </>
        ) : (
          <FileDetails>
            <Thumbnail src={filePreview[index] } alt="Preview" />
          </FileDetails>
        )}
      </Placeholder>)
    }
    </>
  );
};

export default ImgUploadTriangle;
