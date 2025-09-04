import React, { useState } from "react";
import styled from "styled-components";

const SidebarContainer = styled.div`
  width: 98%;
  padding: 10px 0px;
  display: flex;
  border-radius: 10px;
  background-color: white;
`;

const SidebarContentWrapper = styled.div`
  width: 99%;
  padding: 0px;
  border-radius: 10px;
  background-color: white;
`;
const DragIconWrapper = styled.div`
  width: 1%;
  padding: 9px;
  border-radius: 10px;
  background-color: white;
`;
const Title = styled.h3`
  margin-bottom: 15px;
`;

const DocumentIconsList = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  margin-bottom: 10px;
  padding: 5px 5px 0px 5px;
`;

const DocumentIcon = styled.img`
  height: 14px;
  margin: 0px 5px;
  width: auto;
  cursor: pointer;
`;

const DocumentList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 95%;
`;

const DocumentItem = styled.div`
  display: flex;
  align-items: center;
  padding: 4px 10px;
  border: 1px solid ${({ isActive }) => (isActive ? "#10898f" : "#ccc")};
  border-radius: 4px;
  background-color: ${({ isActive }) => (isActive ? "#eaf6f6" : "#fff")};
  position: relative;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
  box-shadow: ${({ isDragging }) =>
    isDragging ? "0px 4px 10px rgba(0, 0, 0, 0.2)" : "none"};
  transform: ${({ isDragging }) => (isDragging ? "scale(1.05)" : "scale(1)")};

  &:hover {
    background-color: #f1f1f1;
    border-color: #10898f;
  }
`;

const DragIconStyled = styled.img`
  height: 12px;
  position: absolute;
  left: -15px; /* Inside the sidebar width */
  top: 50%;
  transform: translateY(-50%);
  cursor: grab;
`;

const Input = styled.input`
  flex: 1;
  border: none;
  color: #555b61;
  font-size: 8px;
  background: transparent;
  outline: none;
`;

const AddButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 10px;
  border: 1px solid #999999;
  border-radius: 4px;
  background-color: #fff;
  position: relative;
  cursor: pointer;

  &:hover {
    background-color: #f1f1f1;
    border-color: #10898f;
  }
`;

const EditStyle = styled.img`
  height: 14px;
  width: auto;
  cursor: pointer;
  margin: 0 10px;
`;

const ArrowIcon = styled.img`
  height: 14px;
  width: auto;
  position: absolute;
  right: -20px; /* Outside the border */
  top: 50%;
  transform: translateY(-50%);
`;

const Sidebar = ({ documents, setDocuments, pages, onUpdatePages }) => {
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [draggingIndex, setDraggingIndex] = useState(null);
  
  

  // Handle drag start
  const handleDragStart = (e, index) => {
    setDraggingIndex(index);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", index);
  };

  // Handle drop
  const handleDrop = (e, index) => {
    e.preventDefault();
    const draggedIndex = parseInt(e.dataTransfer.getData("text/plain"), 10);
    if (draggedIndex === index) return;

    // Update pages
    const updatedPages = [...pages];
    const [draggedPage] = updatedPages.splice(draggedIndex, 1);
    updatedPages.splice(index, 0, draggedPage);

    // Update documents
    const updatedDocuments = [...documents];
    const [draggedDocument] = updatedDocuments.splice(draggedIndex, 1);
    updatedDocuments.splice(index, 0, draggedDocument);

    // Sync updates
    setDocuments(updatedDocuments);
    // Assuming `onUpdatePages` is passed as a prop to sync `content`
    onUpdatePages(updatedPages);
    setDraggingIndex(null);
  };
  // Handle drag over to allow dropping
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // Handle drag end
  const handleDragEnd = () => {
    setDraggingIndex(null);
  };

  return (
    <SidebarContainer>
      <DragIconWrapper></DragIconWrapper>
      <SidebarContentWrapper>
        <Title>Documents</Title>
        <DocumentIconsList>
          <DocumentIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/WarningIcon.svg" alt="Warning Icon" />
          <DocumentIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AddPlusIcon.svg" alt="Add Icon" />
          <DocumentIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/BinIcon.svg" alt="Bin Icon" />
        </DocumentIconsList>
        <DocumentList>
          {selectedDoc === null && (
            <DragIconStyled src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DragIcon.svg" alt="Arrow Icon" />
          )}
          <AddButton
            onClick={() => setDocuments([...documents, "New Document"])}
          >
            New Document
            <EditStyle src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/EditIcon.svg" alt="Edit Icon" />
            {selectedDoc === null && (
              <ArrowIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ArrowLeftIcon.svg" alt="Arrow Icon" />
            )}
          </AddButton>
          {pages?.map((doc, index) => (
            <DocumentItem
              key={index}
              isActive={selectedDoc === index}
              isDragging={draggingIndex === index}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, index)}
              onDragEnd={handleDragEnd}
              onClick={() => setSelectedDoc(index)}
            >
              {selectedDoc === index && (
                <DragIconStyled src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DragIcon.svg" alt="Drag Icon" />
              )}
              <Input type="text" placeholder="Blank Page" value={doc} readOnly />
              {selectedDoc === index && (
                <ArrowIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ArrowLeftIcon.svg" alt="Arrow Icon" />
              )}
            </DocumentItem>
          ))}
        </DocumentList>
      </SidebarContentWrapper>
    </SidebarContainer>
  );
};

export default Sidebar;
