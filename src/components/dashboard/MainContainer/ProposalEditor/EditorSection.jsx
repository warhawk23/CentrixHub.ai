import React, { useState, useCallback } from "react";
import styled from "styled-components";
import Sidebar from "./Sidebar";
import RightSidebarComponent from "./RightSidebarComponent";
import MiddleSection from "./MiddleSection";
import { useDispatch } from "react-redux";
import { setData, setTab } from "../../../../store/middleSectionContentSlice";
import FileUploadPopup from "./FileUploadPopup";
import VideoUploadPopup from "./VideoUploadPopup";
import SelectedShape from "./SelectedShape";
import PageProperty from "./PageProperty";
import { setSelectedShapeProperties } from "../../../../store/shapeProperties";

const EditorContainer = styled.div`
  display: flex;
  flex-direction: column;
  position: fixed;
  width: 100%;
  height: 86vh;
  background-color: #f8f9fa;
`;

const HeaderBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 3px 20px;
  background-color: #f2f4f7;
  border-top: 1px solid #ddd;
`;

const TabContainer = styled.div`
  display: flex;
  align-items: center;
  margin-left: 22%;
`;

const Tab = styled.div`
  display: flex;
  font-size: 14px;
  align-items: center;
  padding: 5px 10px;
  cursor: pointer;
  gap: 3px;

  & span {
    border-bottom: ${({ isActive }) =>
      isActive ? "2px solid #09777C" : "none"};
    padding-bottom: 2px;
  }
`;

const VerticalLine = styled.div`
  width: 1px;
  height: 20px;
  background-color: #ddd;
  margin: 0 5px;
  align-self: center;
`;

const PlusIconButton = styled.img`
  height: 14px;
  width: auto;
  cursor: pointer;
  margin-left: 10px;
`;

const MainContent = styled.div`
  display: flex;
  flex-grow: 1;
`;

const LeftSidebar = styled.div`
  width: 18%;
  background-color: white;
  border-right: 1px solid #ddd;
  padding: 0px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const RightSidebar = styled.div`
  width: 16%;
  background-color: white;
  border-radius: 10px;
  padding: 0px;
  margin: 5px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const HeaderIcon = styled.img`
  height: 14px;
  width: auto;
  cursor: pointer;
`;

const FilerIconWrapper = styled.div`
  padding: 3px;
  height: 18px;
  width: 16px;
  display: flex;
  justify-content: center;
  border-radius: 5px;
  align-items: center;
  background-color: RGBA(16, 137, 143, 0.2);
`;

const FilerIcon = styled.img`
  height: 14px;
  width: auto;
  cursor: pointer;
  background-color: RGBA(16, 137, 143, 0.01);
`;
const PopupOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;
const VideoPopup = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
`;
const EditorSection = ({openModal, users}) => {
  const [tabs, setTabs] = useState(["New Document"]);
  const [activeTab, setActiveTab] = useState(0);
  const [content, setContent] = useState([[""]]);
  const [droppedItems, setDroppedItems] = useState([]);
  const [documents, setDocuments] = useState(["Blank Page"]);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [isVideoPopup, setIsVideoPopup] = useState(false);
  const [filePreview, setFilePreview] = useState([]);
  const [indexValue, setIndexValue] = useState(0);
  const [videoUrl, setVideoUrl] = useState([]);
  const [showPageProperties, setShowPageProperties] = useState(false);
  const [pageSizeOption, setPageSizeOption] = useState("A4");
  const [signatureValue, setSignatureValue] = useState("");
  const [selectedShape, setSelectedShape] = useState(null);
  const [backgroundColor, setBackgroundColor] = useState("#ffffff");
  const [textColor, setTextColor] = useState("#000000");
  const [textPosition, setTextPosition] = useState("Top Left");
  const [tableData, setTableData] = useState([
    { Name: "", Price: "PKR 0.00", Qty: 1, Subtotal: "PKR 0.00" },
    { Name: "", Price: "", Qty: "Subtotal", Subtotal: "PKR 0.00" },
    { Name: "", Price: "", Qty: "Discount", Subtotal: "PKR 0.00" },
    { Name: "", Price: "", Qty: "Tax", Subtotal: "PKR 0.00" },
    { Name: "", Price: "", Qty: "Total", Subtotal: "PKR 0.00" },
  ]);
  const [columns, setColumns] = useState(["Name", "Price", "Qty", "Subtotal"]);
  const fileInputRef = React.useRef(null);
  const dispatch = useDispatch();

  const addTab = () => {
    setTabs([...tabs, `New Document ${tabs.length + 1}`]);
    dispatch(setContent([...content, [""]]));
    setData([...content, [""]]);
    setActiveTab(tabs.length);
    dispatch(setTab(tabs.length));
  };
  const updateContent = (index, value) => {
    const newContent = [...content];
    newContent[index] = value;
    setContent(newContent[activeTab]);
    dispatch(setData(newContent[activeTab]));
  };

  const updatePages = (tabIndex, newPages) => {
    const updatedContent = [...content];
    updatedContent[tabIndex] = newPages;
    setContent(updatedContent);
    dispatch(setData(updatedContent));
    if (tabIndex === activeTab) {
      setDocuments(newPages); // Keep documents synced with the active tab's pages
    }
  };

  const [fieldAddHandler, setFieldAddHandler] = useState(null);

  // Use useCallback to stabilize the field add handler
  const handleFieldAdd = useCallback(
    (field) => {
      if (fieldAddHandler) {
        // Ensure the field is added to the current active tab
        fieldAddHandler({
          ...field,
          tabIndex: activeTab, // Add tab index to help with precise positioning
        });
      }
    },
    [fieldAddHandler, activeTab]
  );
  const handleShapeSelect = (shape) => {
    setSelectedShape(null);
    if (selectedShape?.id !== shape?.id) {
      setSelectedShape(shape);
      dispatch(setSelectedShapeProperties(shape.id));
    }
  };

  const handleShapeDeselect = () => {
    setSelectedShape(null);
  };

  const handlePageSizeChange = (newSize) => {
    setPageSizeOption(newSize);
    console.log(newSize)
  };
  const handlePositionChange = (newPosition) => {
    setTextPosition(newPosition);
  };
  const handleTogglePageProperties = () => {
    setShowPageProperties(true);
    setSelectedShape(null);
  };

  return (
    <EditorContainer>
      <HeaderBar>
        <TabContainer>
          {tabs.map((tab, index) => (
            <React.Fragment key={index}>
              <Tab
                isActive={index === activeTab}
                onClick={() => {
                  setActiveTab(index);
                  dispatch(setTab(index));
                }}
              >
                <HeaderIcon src= "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/EditIcon.svg" alt="Edit Icon" />
                <span>{tab}</span>
              </Tab>
              {index < tabs.length - 1 && <VerticalLine />}
            </React.Fragment>
          ))}
          <VerticalLine />
          <PlusIconButton src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PlusIcon.svg" alt="Add Tab" onClick={addTab} />
        </TabContainer>
        <FilerIconWrapper>
          <FilerIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/FileIcon.svg" alt="File Icon" />
        </FilerIconWrapper>
      </HeaderBar>
      <MainContent>
        <LeftSidebar>
        <Sidebar
            onFieldAdd={(field) => handleFieldAdd(field)}
            setDroppedItems={setDroppedItems}
            openModal={openModal}
            users={users}
          />
        </LeftSidebar>

        <MiddleSection
          pageSizeOption={pageSizeOption}
          onUpdatePages={(newPages) => updatePages(activeTab, newPages)}
          setDocuments={setDocuments}
          onFieldAdd={(handler) => setFieldAddHandler(() => handler)}
          pages={content[activeTab] || []}
          onChange={(value) => updateContent(activeTab, value)}
          setDroppedItems={setDroppedItems}
          droppedItems={droppedItems}
          documents={documents}
          isPopupOpen={isPopupOpen}
          setIsPopupOpen={setIsPopupOpen}
          fileInputRef={fileInputRef}
          onShapeSelect={handleShapeSelect}
          setIsVideoPopup={setIsVideoPopup}
          setFilePreview={setFilePreview}
          filePreview={filePreview}
          setIndexValue={setIndexValue}
          onTogglePageProperties={handleTogglePageProperties}
          indexValue={indexValue}
          setVideoUrl={setVideoUrl}
          videoUrl={videoUrl}
          textPosition={textPosition}
          setSignatureValue={setSignatureValue}
          signatureValue={signatureValue}
          setTableData={setTableData}
          tableData={tableData}
          setColumns={setColumns}
          textColor={textColor}
          columns={columns}
          backgroundColor={backgroundColor}
        />

        <RightSidebar>
        {selectedShape ? (
            <SelectedShape
              shape={selectedShape}
              onClose={()=>setSelectedShape(null)}
              onPageSizeChange={handlePageSizeChange}
            />
          ) : showPageProperties ? (
            <PageProperty
              onClose={() => setShowPageProperties(false)}
              onPageSizeChange={handlePageSizeChange}
              pageSizeOption={pageSizeOption}
              onPositionChange={handlePositionChange}
              onTextColorChange={(color) => {
                setTextColor(color);
              }}
              onBackgroundColorChange={(color) => {
                setBackgroundColor(color);
              }}
            />
          ) : (
            <RightSidebarComponent
              documents={documents}
              setDocuments={setDocuments}
              onUpdatePages={(newPages) => updatePages(activeTab, newPages)}
              pages={content[activeTab] || []}
            />
          )}
        </RightSidebar>
      </MainContent>
      {isPopupOpen && (
        <PopupOverlay>
          <FileUploadPopup
            isPopupOpen={isPopupOpen}
            setIsPopupOpen={setIsPopupOpen}
            setFilePreview={setFilePreview}
            filePreview={filePreview}
            fileInputRef={fileInputRef}
            setIndexValue={setIndexValue}
            indexValue={indexValue}
          />
        </PopupOverlay>
      )}
      {isVideoPopup && (
        <VideoPopup>
          <VideoUploadPopup
            setIsVideoPopup={setIsVideoPopup}
            setVideoUrl={setVideoUrl}
            videoUrl={videoUrl}
            setIndexValue={setIndexValue}
            indexValue={indexValue}
          />
        </VideoPopup>
      )}
    </EditorContainer>
  );
};

export default EditorSection;
