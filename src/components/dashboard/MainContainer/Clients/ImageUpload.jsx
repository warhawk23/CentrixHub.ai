import React, { useState, useEffect } from "react";
import styled from "styled-components";

const FileUploadContainer = styled.div`
  position: relative;
  width: 89%;
  font-size: small;
`;

const Placeholder = styled.div`
  height: 6vh;
  padding: 8px;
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
`;

const FileName = styled.span`
  margin-left: 8px;
  font-size: small;
`;

const ImageUpload = ({
  field,
  index,
  focus,
  onFocus,
  handleChange,
  placeholder = "Drop your image here, or ",
}) => {
  const [file, setFile] = useState('');
  const [imagePreview, setImagePreview] = useState(null);

  // Clean up preview URL on unmount
  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      const validImageTypes = ["image/jpeg", "image/png", "image/gif"];
      if (validImageTypes.includes(selectedFile.type)) {
        setFile(selectedFile);

        // Generate preview URL
        const previewUrl = URL.createObjectURL(selectedFile);
        setImagePreview(previewUrl);

        // Update form data via handleChange
        handleChange(field.uniqueId, selectedFile);
      } else {
        alert("Please upload a valid image file (JPEG, PNG, or GIF).");
      }
    }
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
            <ChooseFileText hasFile={!!file}>click to browse</ChooseFileText>
          </>
        ) : (
          <FileDetails>
            {imagePreview && <Thumbnail src={imagePreview} alt="Preview" />}
            <FileName>{file.name}</FileName>
          </FileDetails>
        )}
      </Placeholder>
      <StyledInput
        type="file"
        name={`${field.name}-${index}`}
        accept="image/*"
        onChange={handleFileChange}
        onClick={() =>{ onFocus(`${field.id}-${index}`);
        handleChange(field.uniqueId, file.name); // Update formData with selected option
      }}
      />
    </FileUploadContainer>
  );
};

export default ImageUpload;
