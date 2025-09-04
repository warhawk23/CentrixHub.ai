import React, { useState } from "react";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePdf, faFileAlt } from "@fortawesome/free-solid-svg-icons";

const FileUploadContainer = styled.div`
  position: relative;
  width: 89%;
  font-size: small;
`;

const Placeholder = styled.div`
  padding: 8px;
  height: 6vh;
  border-radius: 4px;
  border: 1px solid ${({ isFocused }) => (isFocused ? "#C72C88" : "#ccc")};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  background-color: ${({ hasFile }) => (hasFile ? "#f9f9f9" : "white")};
  text-align: center;
  color: ${({ hasFile }) => (hasFile ? "black" : "grey")};
  &:hover {
    background-color: #f3f3f3;
  }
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
  color: ${({ hasFile }) => (hasFile ? "black" : "#C72C88")};
  padding-left: 4px;
`;

const FileDetails = styled.div`
  display: flex;
  align-items: center;
  margin-top: 5px;
`;

const Thumbnail = styled.img`
  width: 45px;
  height: 35px;
  border-radius: 4px;
  margin-right: 8px;
  object-fit: cover;
`;

const FileName = styled.span`
  margin-left: 8px;
  font-size: small;
`;

const FileUpload = ({
  field,
  index,
  focus,
  onFocus,
  onChange,
  placeholder = "Drag and drop files here, or ",
}) => {
  const [file, setFile] = useState(null);
  const [filePreview, setFilePreview] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);

    if (selectedFile) {
      const validImageTypes = ["image/jpeg", "image/png", "image/gif"];
      if (validImageTypes.includes(selectedFile.type)) {
        setFilePreview(URL.createObjectURL(selectedFile)); // Preview URL for images
      } else {
        setFilePreview(null); // No preview for non-image files
      }

      if (onChange) {
        console.log("Selected File:", selectedFile.name);
        onChange(`${field.name}-${field.uniqueId}`, selectedFile);
      }
    }
  };

  const renderFileIcon = () => {
    if (!file) return null;

    const validImageTypes = ["image/jpeg", "image/png", "image/gif"];
    if (validImageTypes.includes(file.type)) {
      return <Thumbnail src={filePreview} alt="Preview" />;
    }

    if (file.type === "application/pdf") {
      return <FontAwesomeIcon icon={faFilePdf} size="2x" color="#FF4136" />;
    }

    return <FontAwesomeIcon icon={faFileAlt} size="2x" color="#10898F" />;
  };

  return (
    <FileUploadContainer>
      <Placeholder
        isFocused={`${field.id}-${index}` === focus}
        hasFile={!!file}
        onClick={() => onFocus(`${field.id}-${index}`)}
      >
        {!file ? (
          <>
            <span>{placeholder}</span>
            <ChooseFileText hasFile={!!file}> Choose File</ChooseFileText>
          </>
        ) : (
          <FileDetails>
            {renderFileIcon()}
            <FileName>{file.name}</FileName>
          </FileDetails>
        )}
      </Placeholder>
      <StyledInput
        type="file"
        name={`${field.id}-${index}`}
        onChange={handleFileChange}
        onClick={() => onFocus(`${field.id}-${index}`)}
      />
    </FileUploadContainer>
  );
};

export default FileUpload;

