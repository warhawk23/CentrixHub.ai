import React, { useEffect, useState } from "react";
import styled from "styled-components";
import DocViewer, { DocViewerRenderers } from "react-doc-viewer";
import { useSelector } from "react-redux";
import SignaturePopup from "./SignaturePopup";
import StampPopup from "./StampPopup";
import SignatureInitialsPopup from "./SignatureInitialsPopup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose, faPlus, faSquare } from "@fortawesome/free-solid-svg-icons";
import { Button } from "@mui/material";
import { SketchPicker } from "react-color";
import ResizableIcon from "./ResizableIcon";
import ImageUpload from "./ImageUpload";
import ImgUploadCircle from "./ImgUploadCircle";
import AttachmentUpload from "./AttachmentUpload";
import ImgUploadTriangle from "./ImgUploadTriangle";
import ImgUploadRectangle from "./ImgUploadRectangle";
import PricingTable from "./PricingTable";
import TableComponent from "./TableComponent";

const MiddleContainer = styled.div`
  flex-grow: 1;
  padding: 20px;
  margin: 10px;
  border-radius: 5px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
  height: calc(80vh - 40px);
  align-items: center;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 90%;
  padding: 5px;
  background-color: #f9f9f9;
`;

const PageNumber = styled.div`
  font-size: 14px;
  color: #555;
  border-radius: 5px;
  background-color: #f2f4f7;
  padding: 5px;
`;

const AddPageButton = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 5px;
  border: 1px solid #ddd;
  border-radius: 5px;
  background-color: #ffffff;
  font-size: 14px;
  color: #555;

  &:hover {
    background-color: #e2e2e2;
  }
`;

const Toolbar = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
`;

const IconButton = styled.img`
  height: 20px;
  width: auto;
  cursor: pointer;

  &:hover {
    opacity: 0.7;
  }
`;
const PageContainer = styled.div`
  flex: 0 0 auto;
  width: 90%;
  height: 60vh;
  border: 1px solid #ddd;
  border-radius: 5px;
  background-color: #ffffff;
  box-sizing: border-box;
  overflow: hidden; // Prevent scrollbars
  margin-bottom: 20px;
  position: relative;
`;

const TextArea = styled.textarea`
  width: 100%;
  height: 100%;
  border: none;
  outline: none;
  resize: none;
  background: transparent;
  font-size: 14px;
  color: #333;
  padding: 10px;
  box-sizing: border-box;
  overflow: hidden;
`;
const DroppedItem = styled.div`
  position: absolute;
  top: 0;
  background-color: #e2f6f7;
  border: 1px solid #10898f;
  border-radius: 5px;
  color: #10898f;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 5px 10px;
  width: 150px;
  height: 23px;
  box-sizing: border-box;
  z-index: 10;

  .client-input {
    border: none;
    outline: none;
    width: 108px;
    height: 18px;
    &::placeholder {
      background-color: #ffe749;
      color: black;
    }
  }
  .date-input {
    border: none;
    outline: none;
    width: 64px;
    height: 18px;
    &::placeholder {
      background-color: #ffe749;
      color: black;
    }
  }
  /* Dropdown container */
  .dropdown {
    position: relative;
    display: inline-block;
  }

  /* Dropdown trigger */
  .dropdown-trigger {
    padding: 8px 12px;
    background-color: #f1f1f1;
    border: 1px solid #ccc;
    border-radius: 4px;
    cursor: pointer;
  }

  /* Dropdown content (hidden by default) */
  .dropdown-content {
    display: block;
    position: absolute;
    top: 114%;
    left: -100%;
    background-color: white;
    box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    width: 200px;
    padding: 6px;
    z-index: 100;
  }

  /* Recipient styling */
  .recipient {
    display: flex;
    align-items: center;
    padding: 4px;
    margin-bottom: 4px;
    cursor: pointer;
  }
  .recipient:hover {
    background-color: #eaeaea;
    border-radius: 6px;
  }

  /* Avatar */
  .avatar1 {
    width: 30px;
    height: 26px;
    background-color: #697484;
    color: white;
    font-size: 12px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 4px;
    img {
      height: 11px;
    }
  }
  /* Avatar */
  .avatar2 {
    width: 30px;
    height: 26px;
    background-color: #c72c88;
    color: white;
    font-size: 12px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 4px;
    img {
      height: 11px;
    }
  }
  /* Avatar */
  .avatar3 {
    width: 30px;
    height: 26px;
    background-color: #50a3a8;
    color: white;
    font-size: 12px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 4px;
    img {
      height: 12px;
    }
  }

  /* Details */
  .details {
    display: flex;
    justify-content: space-between;
  }

  .name {
    font-weight: bold;
    font-size: small;
    color: #333;
    width: 122px;
  }

  .role {
    font-size: 14px;
    font-weight: 500;
    color: #ea1e1e;
  }

  /* Add new recipient styling */
  .add-recipient {
    display: flex;
    align-items: center;
    padding: 4px;
    cursor: pointer;
    margin-bottom: 4px;
  }
  .add-recipient:hover {
    background-color: #eaeaea;
    border-radius: 4px;
  }

  .add-recipient span {
    color: #50a3a8;
    font-weight: 500;
  }
`;
const TexttArea = styled.textarea`
  font-size: small;
  outline: none; /* Remove outline */
  border: 1px solid #10898f; /* Remove border */
  resize: none; /* Optional: Disable resizing */
  color: black;
  font-family: "Roboto";
  width: 100%;
  background-color: transparent;
  height: ${({ height }) => height || "auto"}; /* Handle height prop */

  /* Placeholder styles */
  &::placeholder {
    color: ${({ isRecipient }) => (isRecipient ? "#9C1763" : "#10898f")};
    font-size: medium;
  }
`;

const InputText = styled.input`
  font-size: small;
  outline: none; 
  border: 1px solid #10898f; 
  resize: none; 
  color: black;
  font-family: "Roboto";
  width: 50%;
  padding: 3px;
  background-color: transparent;

  &::placeholder {
    color: ${({ isRecipient }) => (isRecipient ? "#9C1763" : "#10898f")};
    font-size: medium;
  }
`;

const InputCheckbox=styled.input`
    
`;
const AddIconImg=styled.img`
  cursor: pointer;
  margin-right: 3px;
`;
const Popup = styled.div`
  position: absolute;
  top: 22px;
  right: 0%;
  background-color: rgba(0, 0, 0, 0.8);
  padding: 4px;
  border-radius: 4px;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);

  .popupImg {
    transition: background-color 0.3s ease;
    border-radius: 2px;
    position: relative; /* To position the tooltip relative to the image */
  }

  .popupImg:hover {
    background-color: #9c1763;
  }
`;
const StyledImage = styled.img`
  width: auto;
  height: ${(props) => props.height}px;
`;

const CornerToDrag = styled.img``;
const TooltipWrapper = styled.div`
  position: relative; /* Required for positioning the tooltip */
  display: inline-block;

  /* Tooltip Styles */
  &::after {
    content: attr(data-tooltip); /* Content from data-tooltip attribute */
    position: absolute;
    top: 124%; /* Position the tooltip below the element */
    left: -50%;
    background-color: black; /* Tooltip background */
    color: #fff; /* Tooltip text color */
    padding: 8px 12px;
    border-radius: 4px;
    font-size: 12px;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s ease;
    white-space: nowrap; /* Prevent text wrapping */
    z-index: 100;
  }

  &::before {
    content: "";
    position: absolute;
    top: 110%; /* Position the arrow just below the tooltip */
    left: 50%; /* Center the arrow with the tooltip */
    transform: translateX(-50%);
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-bottom: 5px solid black; /* Arrow color matches tooltip background */
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.2s ease;
    z-index: 100;
  }

  &:hover::after,
  &:hover::before {
    opacity: 1;
    visibility: visible;
  }
`;
const TextInput = styled.input`
  outline: none;
  border: none;
  width: 140px;
  color: ${(props) =>
    props.companyActive === "company" ? "#10898f" : "black"};
  padding: 3px;
  background-color: #e2f6f7;
  &::placeholder {
    color: #10898f;
  }
`;
const AttachementImg = styled.img`
  position: absolute;
  top: -10px;
  right: -9px;
`;
const RecipientSpan = styled.span`
  background-color: white;
  color: #9c1763;
  border-radius: 6px;
  box-shadow: 0px 2px 15px -1px #00000029;
  font-size: small;
  padding: 6px;
  top: -37px;
  position: absolute;
  left: 297px;
  font-weight: 500;
`;
const ColorWrapper = styled.div`
  position: absolute;
  background-color: white;
  padding: 14px;
  top: 10px;
  right: 20px;
  box-shadow: 0px 12px 48px 0px #d8d8d8;
  border-radius: 14px;
  z-index: 100;
`;

const CompanyInput = styled.div`
  display: flex;
  flex-direction: column;
  position: absolute;
  transform: translateY(70px);
  width: 254px;
  border: 1px solid #ccc;
  box-shadow: 0px 1.5px 4.2px 2px #00000040;
  border-radius: 8px;
  padding: 12px;
  padding-top: 0px;
`;

const CompanyHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  p {
    color: black;
    font-weight: 500;
  }
`;

const CompanyIcon = styled.div`
  cursor: pointer;
`;

const CompanyInputField = styled.input`
  padding: 10px;
  border: 1px solid black;
  border-radius: 8px;
  outline: none;
`;
const TitleDivWrapper = styled.div`
  input {
    border: none;
    outline: none;
    &::placeholder {
      color: black;
    }
  }
`;
const FileUploadContainer = styled.div`
  width: 46%;
  text-align: center;
  background-color: #ececec;
  border: 1px solid #ddd;
  font-size: small;
  cursor: pointer;
`;
const FileUploadCircle = styled.div`
  position: relative;
  width: 18vh;
  height: 18vh;
  font-size: small;
`;
const FileUploadTriangle = styled.div`
  position: relative;
  width: 18vh;
  height: 18vh;
  font-size: small;
`;
const FileUploadRectangle = styled.div`
  position: relative;
  width: 80%;
  font-size: small;
`;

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
const RadioButtonsContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: fit-content;
  height: fit-content;
  padding: 3px;
  border: 1px dotted rgba(199, 44, 136, 1);
  border-radius: 3px;
`;
const RadioWrapper = styled.label`
  display: flex;
  align-items: center;
  cursor: pointer;
`;

const HiddenRadio = styled.input.attrs(({ checked }) => ({
  type: "radio",
  checked,
}))`
  display: none;
`;

const CustomRadio = styled.span`
  width: 16px;
  height: 16px;
  margin: 2px;
  border-radius: 50%;
  display: inline-block;
  border: 1.5px solid rgba(199, 44, 136, 1);
  position: relative;

  &::after {
    content: "";
    width: 10px;
    height: 10px;
    background-color: rgba(199, 44, 136, 1);
    border-radius: 50%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%) scale(0);
  }

  ${HiddenRadio}:checked + &::after {
    transform: translate(-50%, -50%) scale(1);
  }
`;
const TextField=styled.div`

`;
const TextInputsContainer=styled.div`
display: flex;
flex-direction: column;
gap: 5px;
`;
const MiddleSection = ({
  textColor = { textColor },
  onFieldAdd,
  pages,
  pageSizeOption,
  textPosition,
  droppedItems,
  onShapeSelect,
  setDroppedItems,
  onTogglePageProperties,
  onUpdatePages,
  setDocuments,
  setIsPopupOpen,
  setIsVideoPopup,
  indexValue,
  setIndexValue,
  filePreview,
  videoUrl,
  setFilePreview,
  setVideoUrl,
  setSignatureValue,
  signatureValue,
}) => {
  // const [pages, setPages] = useState([""]);
  const [allCellsOccupied, setAllCellsOccupied] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const [textValue, setTextValue] = useState("");
  const [textInput, setTextInput] = useState([]);
  const [userDropdown, setUserDropdown] = useState(false);
  const [cutItem, setCutItem] = useState(null);
  const [copiedItems, setCopiedItems] = useState(null);
  const [showPaste, setShowPaste] = useState(false);
  const [popupPosition, setPopupPosition] = useState({ x: 0, y: 0 });
  const [colors, setColors] = useState([]);
  const [activePalette, setActivePalette] = useState(null);
  const [textFieldValue, setTextFieldValue] = useState([]);
  const [companyValue, setCompanyValue] = useState([]); // Initialize as an array
  const [tempValue, setTempValue] = useState([]); // Initialize as an array
  const [titleBlack, setTitleBlack] = useState([]);
  const [subHeadingBlack, setSubHeadingBlack] = useState([]);
  const [descriptionBlack, setDescriptionBlack] = useState([]);
  const [titlePink, setTitlePink] = useState([]);
  const [subHeadingPink, setSubHeadingPink] = useState([]);
  const [titleYellow, setTitleYellow] = useState([]);
  const [subHeadingYellow, setSubHeadingYellow] = useState([]);
  const [descriptionYellow, setDescriptionYellow] = useState([]);
  const [titleBlue, setTitleBlue] = useState([]);
  const [subHeadingBlue, setSubHeadingBlue] = useState([]);
  const [descriptionBlue, setDescriptionBlue] = useState([]);
  const [activeAttachmentItem, setActiveAttachmentItem] = useState(null);
  const [documentToView, setDocumentToView] = useState(null);
  const [isSignaturePopupVisible, setIsSignaturePopupVisible] = useState(false);
  const [isStampPopupVisible, setIsStampPopupVisible] = useState(false);
  const [isSignatureInitialsPopupVisible, setIsSignatureInitialsPopupVisible] =
    useState(false);
  const [initialItemId, setInitialItemId] = useState(null);
  const [pageWidth,setPageWidth]=useState('100%');
  const [pageHeight,setPageHeight]=useState('100%');

  const initials =
    useSelector((state) => state.signatureInitial.initials) || [];
  const handleAddPage = () => {
    const newPages = [...pages, ""];
    onUpdatePages(newPages);
    setDocuments((prevDocuments) => [...prevDocuments, ""]); // Add a new document entry
  };
  const handleSignatureClick = () => {
    setIsSignaturePopupVisible(true);
  };
  const handleStampClick = () => {
    setIsStampPopupVisible(true);
  };
  const handleSignatureInitialsClick = (item) => {
    setIsSignatureInitialsPopupVisible(true);
    setInitialItemId(item.id);
  };
  const closeSignaturePopup = () => {
    setIsSignaturePopupVisible(false);
  };
  const closeStampPopup = () => {
    setIsStampPopupVisible(false);
  };
  const closeSignatureInitialsPopup = () => {
    setIsSignatureInitialsPopupVisible(false);
    setInitialItemId(null);
  };
  const handleTextChange = (pageIndex, value) => {
    logFirstLines();
    const newPages = [...pages];
    newPages[pageIndex] = value;
    onUpdatePages(newPages);
    const updatedPages = [...pages];
    updatedPages[pageIndex] = value;

    setDocuments((prevDocuments) => {
      const updatedDocuments = [...prevDocuments];
      updatedDocuments[pageIndex] = value.split("\n")[0] || "Empty Page";
      return updatedDocuments;
    });

    const textArea = document.querySelector(
      `textarea[placeholder="Page ${pageIndex + 1}"]`
    );
    if (textArea.scrollHeight > textArea.offsetHeight) {
      // Overflow detected
      if (pageIndex === pages.length - 1) {
        // Add new page and transfer overflowing content
        const overflowText = value.slice(value.lastIndexOf("\n") + 1);
        newPages[pageIndex] = value.slice(0, value.lastIndexOf("\n"));
        newPages.push(overflowText);
        onUpdatePages(newPages);

        // Move focus to the new page
        setTimeout(() => {
          const nextTextArea = document.querySelector(
            `textarea[placeholder="Page ${pageIndex + 2}"]`
          );
          if (nextTextArea) {
            nextTextArea.focus();
          }
        }, 0);
      }
    }
  };

  const logFirstLines = () => {
    pages.forEach((page, index) => {
      const firstLine = page.split("\n")[0] || "Empty Page";
      console.log(`Page ${index + 1}`, `Line 1: ${firstLine}`);
    });
  };
  const handleShapeClick = (item) => {
    // Check if the item is a shape or has shape-like properties
    if (item.type === "shape" || item.name) {
      // Notify parent component about shape selection
      onShapeSelect(item);
    }
  };
  const handleDrop = (e, pageIndex) => {
    e.preventDefault();

    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();

    const padding = 10;
    const gap = 0;
    const containerWidth = rect.width - 2 * padding;
    const containerHeight = rect.height - 2 * padding;
    const cellWidth = (containerWidth - 2 * gap) / 3;
    const cellHeight = (containerHeight - 14 * gap) / 15;
    let x = e.clientX - rect.left - padding;
    let y = e.clientY - rect.top - padding;
    const colIndex = Math.floor(x / (cellWidth + gap));
    const rowIndex = Math.floor(y / (cellHeight + gap));
    x = colIndex * (cellWidth + gap) + padding;
    y = rowIndex * (cellHeight + gap) + padding;

    let droppedData;
    try {
      const rawData = e.dataTransfer.getData("application/json");
      if (!rawData) {
        console.error("No data in dataTransfer");
        return;
      }
      droppedData = JSON.parse(rawData);
    } catch (err) {
      console.error("Failed to parse dropped data:", err);
      return;
    }

    const itemHeight =
      droppedData.name === "Signature"
        ? 60
        : droppedData.name === "Initials"
        ? 122
        : droppedData.name === "Stamp"
        ? 100
        : droppedData.name === "Select Date"
        ? 23
        : droppedData.name === "Select"
        ? 23
        : droppedData.name === "Text"
        ? 64
        : droppedData.name === "Enter text"
        ? 23
        : droppedData.name === "Enter Title"
        ? 27
        : droppedData.name === "Company name"
        ? 27
        : droppedData.name === "Click to Upload a File"
        ? 27
        : droppedData.name === "Radio Options"
        ? 67
        : droppedData.name === "Checkbox"
        ? 27
        : cellHeight;

    const itemWidth =
      droppedData.name === "Signature"
        ? 200
        : droppedData.name === "Initials"
        ? 170
        : droppedData.name === "Stamp"
        ? 132
        : droppedData.name === "Select Date"
        ? 150
        : droppedData.name === "Select"
        ? 150
        : droppedData.name === "Enter Pricing"
        ? 716
        : droppedData.name === "Text"
        ? 684
        : droppedData.name === "Enter text"
        ? 150
        : droppedData.name === "Enter Title"
        ? 132
        : droppedData.name === "Company name"
        ? 150
        : droppedData.name === "Client name"
        ? 230
        : droppedData.name === "Client name"
        ? 120
        : droppedData.name === "Click to Upload a File"
        ? 150
        : droppedData.name === "Radio Options"
        ? 81
        : droppedData.name === "Checkbox"
        ? 27
        : cellWidth;

    const doesOverlap = (newX, newY, items, currentPageIndex) => {
      return items.some((item) => {
        const overlapX =
          newX < item.x + item.width && newX + itemWidth > item.x;
        const overlapY =
          newY < item.y + item.height && newY + itemHeight > item.y;
        return item.pageIndex === currentPageIndex && overlapX && overlapY;
      });
    };

    // Enforce boundary checks
    if (x + itemWidth > containerWidth) {
      x = containerWidth - itemWidth;
    }
    if (y + itemHeight > containerHeight) {
      y = containerHeight - itemHeight;
    }
    if (x < 0) {
      x = 0;
    }
    if (y < 0) {
      y = 0;
    }

    // Check if the position is valid
    if (!doesOverlap(x, y, droppedItems)) {
      if (droppedData.id) {
        // Update the position of an existing item
        setDroppedItems((prevItems) =>
          prevItems.map((item) =>
            item.id === droppedData.id ? { ...item, x, y, pageIndex } : item
          )
        );
      } else {
        // Add a new item if no overlap
        const newItem = {
          ...droppedData,
          x,
          y,
          width: itemWidth,
          height: itemHeight,
          pageIndex,
          id: Math.random().toString(36).substr(2, 9), // Unique ID for new item
        };

        setDroppedItems((prevItems) => [...prevItems, newItem]);
      }
    } else {
      console.error(
        "Drop location occupied. Item will return to its previous position."
      );
    }
  };

  useEffect(() => {
    const textArea = document.querySelector(".page-container");
    if (textArea) {
      const rect = textArea.getBoundingClientRect();
      const padding = 10;
      const containerWidth = rect.width - 2 * padding;
      const containerHeight = rect.height - 2 * padding;

      const gridColumns = 115;
      const gridRows = 135;
      const grid = Array(gridRows)
        .fill()
        .map(() => Array(gridColumns).fill(false));

      // Find the last completely filled page
      const lastFilledPageIndex = pages.length - 1;

      // Filter items for the current page
      const currentPageItems = droppedItems.filter(
        (item) => item.pageIndex === lastFilledPageIndex
      );

      currentPageItems.forEach((item) => {
        const startCol = Math.floor(item.x / (containerWidth / gridColumns));
        const startRow = Math.floor(item.y / (containerHeight / gridRows));
        const endCol = Math.floor(
          (item.x + item.width) / (containerWidth / gridColumns)
        );
        const endRow = Math.floor(
          (item.y + item.height) / (containerHeight / gridRows)
        );

        // Mark cells as occupied
        for (let row = startRow; row <= endRow; row++) {
          for (let col = startCol; col <= endCol; col++) {
            if (row < gridRows && col < gridColumns) {
              grid[row][col] = true;
            }
          }
        }
      });

      // Count occupied cells
      const occupiedCells = grid.flat().filter((cell) => cell).length;
      const totalCells = gridRows * gridColumns;
      const occupancyPercentage = (occupiedCells / totalCells) * 100;

      // Add a flag to prevent multiple page creations
      if (occupancyPercentage >= 95 && !allCellsOccupied) {
        setDroppedItems((currentItems) =>
          currentItems.map((item) =>
            item.pageIndex === lastFilledPageIndex
              ? { ...item, pageIndex: lastFilledPageIndex }
              : item
          )
        );

        setAllCellsOccupied(true);
      } else if (occupancyPercentage < 95) {
        setAllCellsOccupied(false);
      }
    }
  }, [droppedItems, pages.length, allCellsOccupied]);

  useEffect(() => {
    if (onFieldAdd) {
      onFieldAdd((field) => {
        const currentPage = pages.length - 1;
        const newItem = { ...field, x: 0, y: 0, pageIndex: currentPage };
        setDroppedItems((prevItems) => [...prevItems, newItem]);
      });
    }
  }, []);

  const handleDragStart = (e, item) => {
    const rect = e.target.getBoundingClientRect();
    e.dataTransfer.setData(
      "application/json",
      JSON.stringify({
        id: item.id,
        pageIndex: item.pageIndex,
        offsetX: e.clientX - rect.left, // Mouse offset from the item's left
        offsetY: e.clientY - rect.top, // Mouse offset from the item's top
      })
    );
  };
  const handleCheckboxChange = (itemId) => {
    setDroppedItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, isChecked: !item.isChecked } : item
      )
    );
  };

  const handleShowOptions = (index) => {
    setActiveIndex(index);
  };
  const handleDuplicate = (index) => {
    const fieldToDuplicate = droppedItems[index];
    setDroppedItems((prevFields) => [
      ...prevFields,
      {
        ...fieldToDuplicate,
        id: Date.now(),
        isDuplicate: true,
        duplicateIndex: prevFields.length,
      }, // Assign a unique ID
    ]);
  };
  console.log("dropped items", droppedItems);
  const handleRecipient = (index, name) => {
    setDroppedItems((prevFields) =>
      prevFields.map((field, i) =>
        i === index
          ? {
              ...field,
              isRecipient: true,
              recipientName: name,
            }
          : field
      )
    );
    setUserDropdown(false);
  };
  const handleAttachment = (index) => {
    setDroppedItems((prevFields) => {
      const fieldToDuplicate = prevFields[index];
      const attachedCount = prevFields.filter(
        (field) => field.isAttached
      ).length;

      const newItem = {
        ...fieldToDuplicate,
        id: Date.now(),
        isAttached: true, // The duplicate is marked as attached
        textValue: fieldToDuplicate.textValue || "", // Initialize child field value
        attachedIndex: attachedCount, // Use the current count of attached items
      };

      return prevFields
        .map((field, i) =>
          i === index
            ? {
                ...field,
                hasAttachmentButtonClicked: true,
                attachedIndex: attachedCount,
              }
            : field
        )
        .concat(newItem);
    });
  };
  const handleParentChange = (e) => {
    const newValue = e.target.value;
    setTextValue(newValue);
    setDroppedItems((prevItems) =>
      prevItems.map((item) =>
        item.isAttached ? { ...item, textValue: newValue } : item
      )
    );
  };
  const handleChildChange = (index, e) => {
    const newValue = e.target.value;
    setDroppedItems((prevItems) =>
      prevItems.map((item, i) =>
        i === index ? { ...item, textValue: newValue } : item
      )
    );
  };
  const handleCut = (index, value, text) => {
    setDroppedItems((prevItems) => {
      const cutCount = prevItems.filter((item) => item.isCut).length + 1;

      const itemToCut = {
        ...prevItems[index],
        id: Date.now(),
        isCut: true,
        cutIndex: cutCount, // Assign a unique index for cut items
        ...(Array.isArray(value)
          ? { value: value[index] } // Handle arrays by picking the URL element
          : typeof value === "object" && value !== null
          ? {
              title: value.title,
              subHeading: value.subHeading,
              description: value.description,
            }
          : {
              value: value,
            }),
      };
      if (text === "text Field") {
        setTextFieldValue((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Clear the value from the current field
          return updatedValues;
        });
      }
      if (text === "company Field") {
        setCompanyValue((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Clear the value from the current field
          return updatedValues;
        });
      }
      if (text === "file Preview") {
        setFilePreview((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Set the specific field value to an empty string
          return updatedValues;
        });
      }
      if (text === "video Preview") {
        setVideoUrl((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Set the specific field value to an empty string
          return updatedValues;
        });
      }
      if (text === "text Input") {
        setTextInput((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Clear the value from the current field
          return updatedValues;
        });
      }
      if (text === "popupPink") {
        setTitlePink((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Set the specific field value to an empty string
          return updatedValues;
        });
        setSubHeadingPink((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Set the specific field value to an empty string
          return updatedValues;
        });
      }
      if (text === "popupYellow") {
        setTitleYellow((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Set the specific field value to an empty string
          return updatedValues;
        });
        setSubHeadingYellow((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Set the specific field value to an empty string
          return updatedValues;
        });
        setDescriptionYellow((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Set the specific field value to an empty string
          return updatedValues;
        });
      }
      if (text === "popupBlack") {
        setTitleBlack((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Set the specific field value to an empty string
          return updatedValues;
        });
        setSubHeadingBlack((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Set the specific field value to an empty string
          return updatedValues;
        });
        setDescriptionBlack((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Set the specific field value to an empty string
          return updatedValues;
        });
      }
      if (text === "popupBlue") {
        setTitleBlue((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Set the specific field value to an empty string
          return updatedValues;
        });
        setSubHeadingBlue((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Set the specific field value to an empty string
          return updatedValues;
        });
        setDescriptionBlue((prevValues) => {
          const updatedValues = [...prevValues];
          updatedValues[index] = ""; // Set the specific field value to an empty string
          return updatedValues;
        });
      }

      setCutItem(itemToCut); // Save the cut item
      return prevItems.filter((_, i) => i !== index); // Remove the item from the list
    });
  };
  const handleCopy = (index, value) => {
    setDroppedItems((prevItems) => {
      const copiedCount = prevItems.filter((item) => item.isCopied).length + 1;

      const itemToCopy = {
        ...prevItems[index],
        id: Date.now(),
        isCopied: true,
        copiedIndex: copiedCount, // Assign unique index for copied items
        ...(Array.isArray(value)
          ? { value: value[1] } // Handle arrays by picking the URL element
          : typeof value === "object" && value !== null
          ? {
              title: value.title,
              subHeading: value.subHeading,
              description: value.description,
            }
          : {
              value: value,
            }),
      };
      setCopiedItems(itemToCopy); // Save the copied item
      return prevItems; // Keep the original list unchanged
    });
  };
  console.log("copied items", copiedItems);
  const handleDelete = (index, value) => {
    let filter = droppedItems.filter((v, i) => i !== index);
    setDroppedItems(filter);
    // Clear the specific text field value
    if (value === "text Field") {
      setTextFieldValue((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = ""; // Set the specific field value to an empty string
        return updatedValues;
      });
    }
    if (value === "company Field") {
      setCompanyValue((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = ""; // Set the specific field value to an empty string
        return updatedValues;
      });
    }
    if (value === "file Preview") {
      setFilePreview((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = ""; // Set the specific field value to an empty string
        return updatedValues;
      });
    }
    if (value === "video Preview") {
      setVideoUrl((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = ""; // Set the specific field value to an empty string
        return updatedValues;
      });
    }
    if (value === "text Input") {
      setTextInput((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = ""; // Clear the value from the current field
        return updatedValues;
      });
      setTextValue((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = ""; // Clear the value from the current field
        return updatedValues;
      });
    }
    if (value === "popupPink") {
      setTitlePink((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = "Title"; // Set the specific field value to an empty string
        return updatedValues;
      });
      setSubHeadingPink((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = "Sub heading"; // Set the specific field value to an empty string
        return updatedValues;
      });
    }
    if (value === "popupYellow") {
      setTitleYellow((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = "Title"; // Set the specific field value to an empty string
        return updatedValues;
      });
      setSubHeadingYellow((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = "Sub heading"; // Set the specific field value to an empty string
        return updatedValues;
      });
      setDescriptionYellow((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = "Description"; // Set the specific field value to an empty string
        return updatedValues;
      });
    }
    if (value === "popupBlack") {
      setTitleBlack((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = "Title"; // Set the specific field value to an empty string
        return updatedValues;
      });
      setSubHeadingBlack((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = "Sub heading"; // Set the specific field value to an empty string
        return updatedValues;
      });
      setDescriptionBlack((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = "Description"; // Set the specific field value to an empty string
        return updatedValues;
      });
    }
    if (value === "popupBlue") {
      setTitleBlue((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = "Title"; // Set the specific field value to an empty string
        return updatedValues;
      });
      setSubHeadingBlue((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = "Sub heading"; // Set the specific field value to an empty string
        return updatedValues;
      });
      setDescriptionBlue((prevValues) => {
        const updatedValues = [...prevValues];
        updatedValues[index] = "Description"; // Set the specific field value to an empty string
        return updatedValues;
      });
    }
  };

  const handlePaste = () => {
    if (cutItem) {
      setDroppedItems((prevItems) => [...prevItems, cutItem]); // Add the cut item back
      setCutItem(null); // Clear the cut state
      setShowPaste(false);
      return;
    }
    if (copiedItems) {
      setDroppedItems((prevItems) => [...prevItems, copiedItems]); // Add the cut item back
      setCopiedItems(null); // Clear the cut state
      setShowPaste(false);
      return;
    }
  };
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.ctrlKey && event.key === "v") {
        handlePaste();
      }
    };
    const handleContextMenu = (event) => {
      event.preventDefault(); // Prevent the default context menu
      setShowPaste(true); // Toggle paste button visibility
      const pasteButton = document.getElementById("pasteButton");

      if (pasteButton) {
        setPopupPosition({ x: event.clientX, y: event.clientY });
      }
    };
    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyPress);

    // Cleanup function for removing event listeners
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyPress);
    };
  }, [cutItem, copiedItems, "contextmenu"]); // Dependency on cutItem and selectedIndex
  const handleSetColor = (color, index) => {
    setColors((prevColors) => {
      const newColors = [...prevColors];
      newColors[index] = color.hex; // Update the specific color at the given index
      return newColors;
    });
  };
  const handleShowPalette = (index) => {
    if (activePalette === index) {
      setActivePalette(null); // Close palette if already active
    } else {
      setActivePalette(index); // Open palette for the clicked item
    }
  };
  const handleFocus = (e) => {
    e.target.style.backgroundColor = "#ffffff"; // Set background to white
  };

  const handleBlur = (e) => {
    if (e.target.value.trim() === "") {
      e.target.style.backgroundColor = "#e2f6f7"; // Set background to #e2f6f7 if input is empty
    } else {
      e.target.style.backgroundColor = "#ffffff"; // Keep background white if input is not empty
    }
  };
  const handleKeyPress = (e, index) => {
    if (e.key === "Enter" && tempValue[index]?.trim() !== "") {
      setCompanyValue((prevCompanyValue) => {
        const newCompanyValue = [...prevCompanyValue];
        newCompanyValue[index] = tempValue[index]; // Update with the specific value
        return newCompanyValue;
      });
      setTempValue((prevTempValue) => {
        const newTempValue = [...prevTempValue];
        newTempValue[index] = ""; // Reset the temporary value at the specific index
        return newTempValue;
      });
      setActiveIndex(null); // Reset active index
    }
  };

  const handleTempValue = (value, index) => {
    setTempValue((prevValue) => {
      const newValue = [...prevValue];
      newValue[index] = value; // Update the specific value at the given index
      return newValue;
    });
  };
  const handleTextFieldValue = (value, index) => {
    setTextFieldValue((prevValue) => {
      const newValue = [...prevValue];
      newValue[index] = value; // Update the specific value at the given index
      return newValue;
    });
  };
  const handleTextInputChange = (value, index) => {
    setTextInput((prevValue) => {
      const newValue = [...prevValue];
      newValue[index] = value; // Update the specific value at the given index
      return newValue;
    });
  };
  const handleTitle = (value, index, text) => {
    if (text === "Black") {
      setTitleBlack((prevValue) => {
        const newValue = [...prevValue];
        newValue[index] = value; // Update the specific value at the given index
        return newValue;
      });
    }
    if (text === "Blue") {
      setTitleBlue((prevValue) => {
        const newValue = [...prevValue];
        newValue[index] = value; // Update the specific value at the given index
        return newValue;
      });
    }
    if (text === "Yellow") {
      setTitleYellow((prevValue) => {
        const newValue = [...prevValue];
        newValue[index] = value; // Update the specific value at the given index
        return newValue;
      });
    }
    if (text === "Pink") {
      setTitlePink((prevValue) => {
        const newValue = [...prevValue];
        newValue[index] = value; // Update the specific value at the given index
        return newValue;
      });
    }
  };
  const handleSubHeading = (value, index, text) => {
    if (text === "Black") {
      setSubHeadingBlack((prevValue) => {
        const newValue = [...prevValue];
        newValue[index] = value; // Update the specific value at the given index
        return newValue;
      });
    }
    if (text === "Blue") {
      setSubHeadingBlue((prevValue) => {
        const newValue = [...prevValue];
        newValue[index] = value; // Update the specific value at the given index
        return newValue;
      });
    }
    if (text === "Pink") {
      setSubHeadingPink((prevValue) => {
        const newValue = [...prevValue];
        newValue[index] = value; // Update the specific value at the given index
        return newValue;
      });
    }
    if (text === "Yellow") {
      setSubHeadingYellow((prevValue) => {
        const newValue = [...prevValue];
        newValue[index] = value; // Update the specific value at the given index
        return newValue;
      });
    }
  };
  const handleDescription = (value, index, text) => {
    if (text === "Black") {
      setDescriptionBlack((prevValue) => {
        const newValue = [...prevValue];
        newValue[index] = value; // Update the specific value at the given index
        return newValue;
      });
    }
    if (text === "Blue") {
      setDescriptionBlue((prevValue) => {
        const newValue = [...prevValue];
        newValue[index] = value; // Update the specific value at the given index
        return newValue;
      });
    }
    if (text === "Yellow") {
      setDescriptionYellow((prevValue) => {
        const newValue = [...prevValue];
        newValue[index] = value; // Update the specific value at the given index
        return newValue;
      });
    }
  };
  useEffect(() => {
    return () => {
      if (filePreview) {
        URL.revokeObjectURL(filePreview[indexValue]);
      }
    };
  }, [filePreview]);

  const openPopup = (e, index) => {
    e.stopPropagation(); // Prevent default behavior
    setIsPopupOpen(true);
    setIndexValue(index);
  };
  const openVideoPopup = (e, index) => {
    e.stopPropagation(); // Prevent default behavior
    setIsVideoPopup(true);
    setIndexValue(index);
  };

  const handleRadioSelect = (index, radioId) => {
    const updatedItems = [...droppedItems];
    updatedItems[index].selectedButton = radioId;
    setDroppedItems(updatedItems);
  };
  function handleAddRadioOption(itemId) {
    setDroppedItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId
          ? { ...item, numberOfOptions: (item.numberOfOptions || 2) + 1 }
          : item
      )
    );
  }
  function handleAddInputText(itemId){
    setDroppedItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId
          ? { ...item, textInputs: (item.textInputs || 1) + 1 }
          : item
      )
    );
  }
  const getTextAlignment = (position) => {
    switch (position) {
      case "Top Left":
        return {
          textAlign: "left",
          justifyContent: "flex-start",
          alignItems: "flex-start",
        };
      case "Top Center":
        return {
          textAlign: "center",
          justifyContent: "flex-start",
          alignItems: "center",
        };
      case "Top Right":
        return {
          textAlign: "right",
          justifyContent: "flex-start",
          alignItems: "flex-end",
        };
      case "Center Left":
        return {
          textAlign: "left",
          justifyContent: "center",
          alignItems: "flex-start",
        };
      case "Center":
        return {
          textAlign: "center",
          justifyContent: "center",
          alignItems: "center",
        };
      case "Center Right":
        return {
          textAlign: "right",
          justifyContent: "center",
          alignItems: "flex-end",
        };
      case "Bottom Left":
        return {
          textAlign: "left",
          justifyContent: "flex-end",
          alignItems: "flex-start",
        };
      case "Bottom Center":
        return {
          textAlign: "center",
          justifyContent: "flex-end",
          alignItems: "center",
        };
      case "Bottom Right":
        return {
          textAlign: "right",
          justifyContent: "flex-end",
          alignItems: "flex-end",
        };
      default:
        return {
          textAlign: "center",
          justifyContent: "center",
          alignItems: "center",
        };
    }
  };
  const textAlignmentStyles = getTextAlignment(textPosition);

  const getPageContainerDimensions = (option) => {
    switch (option) {
      case "A4":
        return {
          width: "100%",
          height: "60vh",
        };
      case "Portrait":
        return {
          width: "45%", // Adjust ratio for screen display
          height: "80vh",
        };
      case "WideScreen":
        return {
          width: "70%", // Adjust ratio for screen display
          height: "40vh",
        };
      default:
        return {
          width: "100%",
          height: "60vh",
        };
    }
  };
  const handleFileUploadComplete = async (fileInfo) => {
    try {
      const corsEnabledUrl = `${fileInfo.url}?alt=media`;

      const fileTypeMap = {
        "application/pdf": "pdf",
        "application/msword": "doc",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
        "image/jpeg": "jpg",
        "image/png": "png",
        "application/vnd.ms-powerpoint": "ppt",
        "application/vnd.openxmlformats-officedocument.presentationml.presentation": "pptx",
      };

      const mappedFileType = fileTypeMap[fileInfo.type] || "unknown";

      if (mappedFileType === "pdf") {
        setDroppedItems((prevItems) =>
          prevItems.map((item) =>
            item.id === activeAttachmentItem.id
              ? {
                  ...item,
                  uploadedFile: corsEnabledUrl,
                  fileType: "pdf",
                  fileName: fileInfo.name,
                  width: 100,
                  height: 100,
                }
              : item
          )
        );
        return;
      }

      const img = new Image();
      img.src = corsEnabledUrl;

      img.onload = () => {
        const naturalWidth = img.naturalWidth;
        const naturalHeight = img.naturalHeight;

        setDroppedItems((prevItems) =>
          prevItems.map((item) =>
            item.id === activeAttachmentItem.id
              ? {
                  ...item,
                  uploadedFile: corsEnabledUrl,
                  width: naturalWidth,
                  height: naturalHeight,
                  fileType: mappedFileType,
                  fileName: fileInfo.name,
                }
              : item
          )
        );
      };

      img.onerror = () => {
        console.error("Error loading image");
        setDroppedItems((prevItems) =>
          prevItems.map((item) =>
            item.id === activeAttachmentItem.id
              ? { ...item, uploadedFile: corsEnabledUrl, fileType: mappedFileType }
              : item
          )
        );
      };
    } catch (error) {
      console.error("CORS Error:", error);
    }
  };

  useEffect(()=>{
    const { width: widthPage, height: heightPage } = getPageContainerDimensions(pageSizeOption);
    setPageWidth(widthPage)
    setPageHeight(heightPage)
    console.log(pageWidth);
  },[pageSizeOption])

  return (
    <MiddleContainer >
      {documentToView && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "80%",
            height: "80%",
            zIndex: 1000,
          }}
        >
          <button
            onClick={() => setDocumentToView(null)}
            style={{ position: "absolute", top: 0, right: 0, zIndex: 1001 }}
          >
            Close
          </button>
          <DocViewer
            documents={documentToView}
            pluginRenderers={DocViewerRenderers}
            config={{
              header: {
                disableHeader: false,
                disableFileName: false,
              },
            }}
          />
        </div>
      )}
      <Header>
        <PageNumber>Pages: {pages.length}</PageNumber>
        <AddPageButton onClick={handleAddPage}>
          <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PlusIcon.svg" alt="Add Page" />
        </AddPageButton>
        <Toolbar>
          <IconButton
            onClick={onTogglePageProperties}
            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/SettingIcon.svg"
            alt="Settings"
          />
          <IconButton src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CopyIcon.svg" alt="Copy" />
          <IconButton src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/SaveIcon.svg" alt="Save" />
          <IconButton src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/EyeIcon.svg" alt="Preview" />
          <IconButton src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ArrowHeadDownIcon.svg" alt="Download" />
          <IconButton src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TealBinIcon.svg" alt="Delete" />
        </Toolbar>
      </Header>
      {pages.map((content, pageIndex) => (
        <PageContainer
          style={{ position: "relative", width:`${pageWidth}`, height:`${pageHeight}`}}
          key={pageIndex}
          onDrop={(e) => handleDrop(e, pageIndex)}
          onDragOver={(e) => e.preventDefault()}
          className="page-container"
        >
          {droppedItems.some(
              (item) => item.pageIndex === pageIndex && item.fileType === "pdf"
            ) ? (
              <iframe
                src={
                  droppedItems.find(
                    (item) => item.pageIndex === pageIndex && item.fileType === "pdf"
                  )?.uploadedFile
                }
                title="pdf"
                width="100%"
                height="100%"
                style={{ border: "none" }}
              />
            ) : (
              <>
          <TextArea
            
            value={content}
            onChange={(e) => handleTextChange(pageIndex, e.target.value)}
            placeholder={`Page ${pageIndex + 1}`}
            ref={(el) => {
              if (el && pageIndex === pages.length - 1) {
                el.scrollTop = el.scrollHeight; // Ensure scroll is always at the bottom
              }
            }}
            style={{
              textAlign: textAlignmentStyles.textAlign,
              width: "100%",
              height: "100%",
              color: textColor, // Also add this for additional assurance
            }}
          />
          {showPaste && (cutItem !== null || copiedItems !== null) && (
            <Button
              id="pasteButton"
              variant="outlined"
              size="small"
              onClick={handlePaste}
              style={{
                position: "absolute",
                top: popupPosition.y,
                left: popupPosition.x,
                zIndex: 100,
                border: "1px solid #10898f", // Add border color
                color: "#10898f", // Text color
                backgroundColor: "white", // Optional: Background color for better contrast
              }}
            >
              Paste
            </Button>
          )}
          {activePalette !== null && activeIndex !== null && (
            <ColorWrapper>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <div></div>
                <FontAwesomeIcon
                  icon={faClose}
                  onClick={() => setActivePalette(null)}
                  style={{
                    color: "#474b53",
                    paddingBottom: "8px",
                    cursor: "pointer",
                  }}
                />
              </div>
              <SketchPicker
                color={colors[activePalette] || "#ececec"} // Default color if no color is set for this index
                onChange={(color) => handleSetColor(color, activePalette)} // Pass the index to the handler
              />
            </ColorWrapper>
          )}
          {isSignaturePopupVisible && (
            <SignaturePopup
              isVisible={isSignaturePopupVisible}
              onClose={closeSignaturePopup}
              setSignatureValue={setSignatureValue}
              signatureValue={signatureValue}
            />
          )}
          {isStampPopupVisible && (
            <StampPopup
              isVisible={isStampPopupVisible}
              onClose={closeStampPopup}
            />
          )}
          {isSignatureInitialsPopupVisible && (
            <SignatureInitialsPopup
              isVisible={isSignatureInitialsPopupVisible}
              onClose={closeSignatureInitialsPopup}
              id={initialItemId}
            />
          )}
          {droppedItems
            .filter((item) => item.pageIndex === pageIndex) // Filter items for the current page
            .map((item, index) => {
              const foundInitial = initials.find(
                (initial) =>
                  String(initial.id).trim() === String(item.id).trim()
              );
              const alreadyHasInitials = !!foundInitial; // Convert to boolean
              const initialsValue = foundInitial?.value;

              return (
                <DroppedItem
                  key={index}
                  draggable
                  onDragStart={(e) => handleDragStart(e, item)}
                  onClick={() => {
                    if (item.name === "Signature") {
                      handleSignatureClick(item);
                    } else if (item.name === "Stamp") {
                      handleStampClick(item);
                    }else if (
                      (item.type === "Attachment" && item.uploadedFile == null) ||
                      item.name === "Click to Upload a File"
                    ) {
                      setActiveAttachmentItem(item);
                      console.log("Attachment clicked");
                    } 
                     else if (
                      item.name === "Initials" &&
                      !alreadyHasInitials
                    ) {
                      handleSignatureInitialsClick(item);
                    } else if(item.name === "square" || item.name === "circle" || item.name === "rectangle" || item.name === "triangle" ){
                      handleShapeClick(item);
                    }
                  }}
                  style={{
                    position: "absolute",
                    width:
                        item.name === "Text"
                        ? '80%'
                        :item.name !== "Radio Options"
                        ? `${item.width}px`
                        : "fit-content",
                    height:
                      item.name === "Radio Options"
                        ? "fit-content"
                        : item.name === "Initials" && alreadyHasInitials
                        ? "fit-content"
                        : `${item.height}px`,
                    transform: `translate(${item.x}px, ${item.y}px)`,
                    display: "flex",
                    alignItems: "center",
                    padding:
                      item.name === "Initials" && alreadyHasInitials
                        ? "10px"
                        :item.name ==="Text"
                        ?"0px"
                        : "",
                    justifyContent:
                      item.name === "Client name" ? "space-between" : "center",
                    border: item.isRecipient
                      ? "1px solid #9C1763"
                      : item.name === "Enter text"
                      ? "1px solid #10898f"
                      : item.name === "Company name"
                      ? "1px solid #10898f"
                      : item.name === "Radio Options"
                      ? "none"
                      : item.name === "Text"
                      ? "none"
                      : item.name === "Initials"
                      ? "1px solid #10898f"
                      :((item.name === "Click to Upload a File" ||
                        item.type === "Attachment") && (
                        item.uploadedFile == null))
                      ? "1px solid #10898f"
                      : item.name === "Stamp"
                      ? "1px solid #10898f"
                      : item.name === "Signature"
                      ? "1px solid #9C1763"
                      : "none", // Checkbox-specific border
                    background: item.isRecipient
                      ? "rgba(209, 81, 154, 0.2)"
                      : item.name === "Signature"
                      ? "#ffecf7"
                      : item.name === "Enter text"
                      ? "#e2f6f7"
                      : item.name === "Initials"
                      ? "#e2f6f7"
                      : item.name === "Stamp"
                      ? "#e2f6f7"
                      : item.name === "Company name"
                      ? "#e2f6f7"
                      : item.name === "Initials" && alreadyHasInitials
                      ? "transparent"
                      : "transparent",
                    color:
                      item.name === "popupBlack"
                        ? "black"
                        : "popupBlue"
                        ? "black"
                        : "popupPink"
                        ? "black"
                        : "popupYellow"
                        ? "black"
                        : "",
                    borderRadius:
                      item.name === "Text"
                        ? "0px"
                        : item.name === "Company name"
                        ? "0px"
                        : item.name === "Enter text"
                        ? "0px"
                        : item.name === "Signature"
                        ? "0px"
                        : item.name === "Initials" && alreadyHasInitials
                        ? "1px"
                        : "",
                    marginTop: item.isAttached
                      ? `${66 * (item.attachedIndex + index)}px`
                      : item.isCopied
                      ? `${36 * (item.copiedIndex + index)}px`
                      : item.isDuplicate
                      ? `${36 * (item.duplicateIndex + index)}px`
                      : "0", // Dynamically increase margin
                  }}
                >
                  {item.name === "Enter Pricing" ? (
                    
                      <PricingTable onClick={()=>handleShowOptions(index)} isCopied={item.isCopied} valuee={item.value} activeIndex={activeIndex} index={index} setDroppedItems={setDroppedItems} droppedItems={droppedItems} handleDuplicate={handleDuplicate} setCutItem={setCutItem} setCopiedItems={setCopiedItems} isCut={item.isCut}/>
                  ) :item.name === "Table" ?(
                    <TableComponent onClick={()=>handleShowOptions(index)} isCopied={item.isCopied} valuee={item.value} activeIndex={activeIndex} index={index} setDroppedItems={setDroppedItems} droppedItems={droppedItems} handleDuplicate={handleDuplicate} setCutItem={setCutItem} setCopiedItems={setCopiedItems} isCut={item.isCut}/>
                  ): item.name === "Enter Date" ? (
                    <>
                      <input
                        className="date-input"
                        type="text"
                        placeholder="[Due.Date]"
                      />
                    </>
                  ) : item.name === "Client name" ? (
                    <>
                      <input
                        className="client-input"
                        type="text"
                        placeholder="[Client.FirstName]"
                      />
                      <input
                        className="client-input"
                        type="text"
                        placeholder="[Client.LastName]"
                      />
                    </>
                  ) : item.name === "Signature" ? (
                    <>
                      {signatureValue ? (
                        signatureValue.startsWith("data:image/png") ? (
                          <div
                            style={{
                              width: "197px",
                              height: "58px",
                              background: "white",
                            }}
                          >
                            <img
                              style={{ width: "100%", height: "100%" }}
                              src={signatureValue}
                              alt="Signature"
                            />
                          </div>
                        ) : (
                          <div style={{ fontWeight: "bold" }}>
                            {signatureValue}
                          </div>
                        )
                      ) : (
                        <>
                          <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/SignatureIcon.svg" alt="Signature Icon" />
                          <span
                            style={{ color: "#C72C88", fontWeight: "bold" }}
                          >
                            {item.name}
                          </span>
                        </>
                      )}
                    </>
                  ) : item.name === "squaree" ? (
                    <>
                      {item.isCopied ? (
                        <FileUploadContainer
                          onClick={(e) => {
                            openPopup(e, index);
                            handleShowOptions(index);
                          }}
                        >
                          <ImageUpload
                            index={index}
                            filePreview={filePreview}
                            isCopied={item.isCopied}
                            value={item.value}
                          />
                        </FileUploadContainer>
                      ) : item.isCut ? (
                        <FileUploadContainer
                          onClick={(e) => {
                            openPopup(e, index);
                            handleShowOptions(index);
                          }}
                        >
                          <ImageUpload
                            index={index}
                            filePreview={filePreview}
                            isCut={item.isCut}
                            value={item.value}
                          />
                        </FileUploadContainer>
                      ) : (
                        <FileUploadContainer
                          onClick={(e) => {
                            openPopup(e, index);
                            handleShowOptions(index);
                          }}
                        >
                          <ImageUpload
                            index={index}
                            filePreview={filePreview}
                          />
                        </FileUploadContainer>
                      )}
                      {activeIndex === index && (
                        <Popup
                          style={{
                            top: "-84px",
                          }}
                        >
                          <div className="dropdown">
                            <TooltipWrapper
                              data-tooltip="User"
                              onClick={() => setUserDropdown(!userDropdown)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                alt="User"
                              />
                            </TooltipWrapper>
                            {userDropdown && (
                              <div className="dropdown-content">
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "Abdul Rehman")
                                  }
                                >
                                  <div className="avatar1">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">
                                      Abdul Rehman (you)
                                    </span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "John Smith")
                                  }
                                >
                                  <div className="avatar2">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">John Smith</span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div className="add-recipient">
                                  <div className="avatar3">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                  </div>
                                  <span>Add new recipient</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <TooltipWrapper
                            data-tooltip="Copy & Link"
                            onClick={() => handleAttachment(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                              alt="Attachment"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Cut (Ctrl+X)"
                            onClick={() =>
                              handleCut(
                                index,
                                filePreview[index],
                                "file Preview"
                              )
                            }
                          >
                            <img
                              className="popupImg"
                              src= "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                              alt="Scissor"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Properties">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                              alt="Properties"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Copy"
                            onClick={() =>
                              handleCopy(index, filePreview[index])
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                              alt="Copy"
                            />
                          </TooltipWrapper>

                          <TooltipWrapper
                            data-tooltip="Duplicate"
                            onClick={() => handleDuplicate(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                              alt="Duplicate"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Delete">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                              alt="Delete"
                              onClick={() =>
                                handleDelete(index, "file Preview")
                              }
                            />
                          </TooltipWrapper>
                        </Popup>
                      )}
                    </>
                  ) : item.name === "circlee" ? (
                    <>
                      {item.isCopied ? (
                        <FileUploadCircle
                          onClick={(e) => {
                            openPopup(e, index);
                            handleShowOptions(index);
                          }}
                        >
                          <ImgUploadCircle
                            index={index}
                            filePreview={filePreview}
                            isCopied={item.isCopied}
                            value={item.value}
                          />
                        </FileUploadCircle>
                      ) : item.isCut ? (
                        <FileUploadCircle
                          onClick={(e) => {
                            openPopup(e, index);
                            handleShowOptions(index);
                          }}
                        >
                          <ImgUploadCircle
                            index={index}
                            filePreview={filePreview}
                            isCut={item.isCut}
                            value={item.value}
                          />
                        </FileUploadCircle>
                      ) : (
                        <FileUploadCircle
                          onClick={(e) => {
                            openPopup(e, index);
                            handleShowOptions(index);
                          }}
                        >
                          <ImgUploadCircle
                            index={index}
                            filePreview={filePreview}
                          />
                        </FileUploadCircle>
                      )}
                      {activeIndex === index && (
                        <Popup
                          style={{
                            top: "-84px",
                          }}
                        >
                          <div className="dropdown">
                            <TooltipWrapper
                              data-tooltip="User"
                              onClick={() => setUserDropdown(!userDropdown)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                alt="User"
                              />
                            </TooltipWrapper>
                            {userDropdown && (
                              <div className="dropdown-content">
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "Abdul Rehman")
                                  }
                                >
                                  <div className="avatar1">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">
                                      Abdul Rehman (you)
                                    </span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "John Smith")
                                  }
                                >
                                  <div className="avatar2">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">John Smith</span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div className="add-recipient">
                                  <div className="avatar3">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                  </div>
                                  <span>Add new recipient</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <TooltipWrapper
                            data-tooltip="Copy & Link"
                            onClick={() => handleAttachment(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                              alt="Attachment"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Cut (Ctrl+X)"
                            onClick={() =>
                              handleCut(
                                index,
                                filePreview[index],
                                "file Preview"
                              )
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                              alt="Scissor"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Properties">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                              alt="Properties"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Copy"
                            onClick={() =>
                              handleCopy(index, filePreview[index])
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                              alt="Copy"
                            />
                          </TooltipWrapper>

                          <TooltipWrapper
                            data-tooltip="Duplicate"
                            onClick={() => handleDuplicate(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                              alt="Duplicate"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Delete">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                              alt="Delete"
                              onClick={() =>
                                handleDelete(index, "file Preview")
                              }
                            />
                          </TooltipWrapper>
                        </Popup>
                      )}
                    </>
                  ) : item.name === "trianglee" ? (
                    <>
                      {item.isCopied ? (
                        <FileUploadTriangle
                          onClick={(e) => {
                            openPopup(e, index);
                            handleShowOptions(index);
                          }}
                        >
                          <ImgUploadTriangle
                            index={index}
                            filePreview={filePreview}
                            isCopied={item.isCopied}
                            value={item.value}
                          />
                        </FileUploadTriangle>
                      ) : item.isCut ? (
                        <FileUploadTriangle
                          onClick={(e) => {
                            openPopup(e, index);
                            handleShowOptions(index);
                          }}
                        >
                          <ImgUploadTriangle
                            index={index}
                            filePreview={filePreview}
                            isCut={item.isCut}
                            value={item.value}
                          />
                        </FileUploadTriangle>
                      ) : (
                        <FileUploadTriangle
                          onClick={(e) => {
                            openPopup(e, index);
                            handleShowOptions(index);
                          }}
                        >
                          <ImgUploadTriangle
                            filePreview={filePreview}
                            index={index}
                          />
                        </FileUploadTriangle>
                      )}
                      {activeIndex === index && (
                        <Popup
                          style={{
                            top: "-84px",
                          }}
                        >
                          <div className="dropdown">
                            <TooltipWrapper
                              data-tooltip="User"
                              onClick={() => setUserDropdown(!userDropdown)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                alt="User"
                              />
                            </TooltipWrapper>
                            {userDropdown && (
                              <div className="dropdown-content">
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "Abdul Rehman")
                                  }
                                >
                                  <div className="avatar1">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">
                                      Abdul Rehman (you)
                                    </span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "John Smith")
                                  }
                                >
                                  <div className="avatar2">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">John Smith</span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div className="add-recipient">
                                  <div className="avatar3">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                  </div>
                                  <span>Add new recipient</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <TooltipWrapper
                            data-tooltip="Copy & Link"
                            onClick={() => handleAttachment(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                              alt="Attachment"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Cut (Ctrl+X)"
                            onClick={() =>
                              handleCut(
                                index,
                                filePreview[index],
                                "file Preview"
                              )
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                              alt="Scissor"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Properties">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                              alt="Properties"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Copy"
                            onClick={() =>
                              handleCopy(index, filePreview[index])
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                              alt="Copy"
                            />
                          </TooltipWrapper>

                          <TooltipWrapper
                            data-tooltip="Duplicate"
                            onClick={() => handleDuplicate(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                              alt="Duplicate"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Delete">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                              alt="Delete"
                              onClick={() =>
                                handleDelete(index, "file Preview")
                              }
                            />
                          </TooltipWrapper>
                        </Popup>
                      )}
                    </>
                  ) : item.name === "rectanglee" || item.name === "Video" ? (
                    <>
                      {item.isCopied ? (
                        <FileUploadRectangle
                          onClick={(e) => {
                            openVideoPopup(e, index);
                            handleShowOptions(index);
                          }}
                        >
                          <ImgUploadRectangle
                            index={index}
                            videoUrl={videoUrl}
                            isCopied={item.isCopied}
                            value={item.value}
                          />
                        </FileUploadRectangle>
                      ) : item.isCut ? (
                        <FileUploadRectangle
                          onClick={(e) => {
                            openVideoPopup(e, index);
                            handleShowOptions(index);
                          }}
                        >
                          <ImgUploadRectangle
                            index={index}
                            videoUrl={videoUrl}
                            isCut={item.isCut}
                            value={item.value}
                          />
                        </FileUploadRectangle>
                      ) : (
                        <FileUploadRectangle
                          onClick={(e) => {
                            openVideoPopup(e, index);
                            handleShowOptions(index);
                          }}
                        >
                          <ImgUploadRectangle
                            videoUrl={videoUrl}
                            index={index}
                          />
                        </FileUploadRectangle>
                      )}
                      {activeIndex === index && (
                        <Popup
                          style={{
                            top: "-78px",
                          }}
                        >
                          <div className="dropdown">
                            <TooltipWrapper
                              data-tooltip="User"
                              onClick={() => setUserDropdown(!userDropdown)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                alt="User"
                              />
                            </TooltipWrapper>
                            {userDropdown && (
                              <div className="dropdown-content">
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "Abdul Rehman")
                                  }
                                >
                                  <div className="avatar1">
                                    <img src= "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg"/>
                                  </div>
                                  <div className="details">
                                    <span className="name">
                                      Abdul Rehman (you)
                                    </span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "John Smith")
                                  }
                                >
                                  <div className="avatar2">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">John Smith</span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div className="add-recipient">
                                  <div className="avatar3">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                  </div>
                                  <span>Add new recipient</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <TooltipWrapper
                            data-tooltip="Copy & Link"
                            onClick={() => handleAttachment(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                              alt="Attachment"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Cut (Ctrl+X)"
                            onClick={() =>
                              handleCut(index, videoUrl[index], "video Preview")
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                              alt="Scissor"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Properties">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                              alt="Properties"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Copy"
                            onClick={() => handleCopy(index, videoUrl[index])}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                              alt="Copy"
                            />
                          </TooltipWrapper>

                          <TooltipWrapper
                            data-tooltip="Duplicate"
                            onClick={() => handleDuplicate(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                              alt="Duplicate"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Delete">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                              alt="Delete"
                              onClick={() =>
                                handleDelete(index, "video Preview")
                              }
                            />
                          </TooltipWrapper>
                        </Popup>
                      )}
                    </>
                  ) : item.name === "Enter text" ? (
                    <>
                      {item.isCopied ? (
                        <TextInput
                          type="text"
                          placeholder="Enter text"
                          value={textFieldValue[index] || item.value || ""}
                          onChange={(e) =>
                            handleTextFieldValue(e.target.value, index)
                          }
                          onClick={() => handleShowOptions(index)}
                          onFocus={handleFocus}
                          onBlur={handleBlur}
                        />
                      ) : item.isDuplicate ? (
                        <TextInput
                          type="text"
                          placeholder="Enter text"
                          value={textFieldValue[index]}
                          onChange={(e) =>
                            handleTextFieldValue(e.target.value, index)
                          }
                          onClick={() => handleShowOptions(index)}
                          onFocus={handleFocus}
                          onBlur={handleBlur}
                        />
                      ) : item.isCut ? (
                        <TextInput
                          type="text"
                          placeholder="Enter text"
                          value={textFieldValue[index] || item.value || ""}
                          onChange={(e) =>
                            handleTextFieldValue(e.target.value, index)
                          }
                          onClick={() => handleShowOptions(index)}
                          onFocus={handleFocus}
                          onBlur={handleBlur}
                        />
                      ) : (
                        <TextInput
                          type="text"
                          placeholder="Enter text"
                          value={textFieldValue[index]}
                          onChange={(e) =>
                            handleTextFieldValue(e.target.value, index)
                          }
                          onClick={() => handleShowOptions(index)}
                          onFocus={handleFocus}
                          onBlur={handleBlur}
                        />
                      )}
                      {activeIndex === index && (
                        <Popup
                          style={{
                            top: "-42px",
                            width: "175px",
                          }}
                        >
                          <div className="dropdown">
                            <TooltipWrapper
                              data-tooltip="User"
                              onClick={() => setUserDropdown(!userDropdown)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                alt="User"
                              />
                            </TooltipWrapper>
                            {userDropdown && (
                              <div className="dropdown-content">
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "Abdul Rehman")
                                  }
                                >
                                  <div className="avatar1">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">
                                      Abdul Rehman (you)
                                    </span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "John Smith")
                                  }
                                >
                                  <div className="avatar2">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">John Smith</span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div className="add-recipient">
                                  <div className="avatar3">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                  </div>
                                  <span>Add new recipient</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <TooltipWrapper
                            data-tooltip="Copy & Link"
                            onClick={() => handleAttachment(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                              alt="Attachment"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Cut (Ctrl+X)"
                            onClick={() =>
                              handleCut(
                                index,
                                textFieldValue[index],
                                "text Field"
                              )
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                              alt="Scissor"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Properties">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                              alt="Properties"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Copy"
                            onClick={() =>
                              handleCopy(index, textFieldValue[index])
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                              alt="Copy"
                            />
                          </TooltipWrapper>

                          <TooltipWrapper
                            data-tooltip="Duplicate"
                            onClick={() => handleDuplicate(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                              alt="Duplicate"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Delete">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                              alt="Delete"
                              onClick={() => handleDelete(index, "text Field")}
                            />
                          </TooltipWrapper>
                        </Popup>
                      )}
                    </>
                  ) : item.name === "circle" ? (
                    <div onClick={() => handleShowOptions(index)}>
                      <ResizableIcon
                        icon="circle"
                        color={colors[index] || "#ececec"}
                        initialSize={96}
                        id={item.id}
                      />
                      {activeIndex === index && (
                        <Popup
                          style={{
                            top: "-80px",
                            width: "250px",
                          }}
                        >
                          <div className="dropdown">
                            <TooltipWrapper
                              data-tooltip="Color Palete"
                              onClick={() => handleShowPalette(index)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/colorPalete.svg"
                                alt="colorPalete"
                              />
                            </TooltipWrapper>

                            <TooltipWrapper data-tooltip="Layers">
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/layers.svg"
                                alt="layers"
                              />
                            </TooltipWrapper>
                            <TooltipWrapper data-tooltip="Library">
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/library.svg"
                                alt="library"
                              />
                            </TooltipWrapper>

                            <TooltipWrapper
                              data-tooltip="User"
                              onClick={() => setUserDropdown(!userDropdown)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                alt="User"
                              />
                            </TooltipWrapper>
                            {userDropdown && (
                              <div className="dropdown-content">
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "Abdul Rehman")
                                  }
                                >
                                  <div className="avatar1">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">
                                      Abdul Rehman (you)
                                    </span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "John Smith")
                                  }
                                >
                                  <div className="avatar2">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">John Smith</span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div className="add-recipient">
                                  <div className="avatar3">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                  </div>
                                  <span>Add new recipient</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <TooltipWrapper
                            data-tooltip="Copy & Link"
                            onClick={() => handleAttachment(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                              alt="Attachment"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Cut (Ctrl+X)"
                            onClick={() =>
                              handleCut(index, colors[index], "shape")
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                              alt="Scissor"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Properties">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                              alt="Properties"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Copy"
                            onClick={() => handleCopy(index, colors[index])}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                              alt="Copy"
                            />
                          </TooltipWrapper>

                          <TooltipWrapper
                            data-tooltip="Duplicate"
                            onClick={() => handleDuplicate(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                              alt="Duplicate"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Delete">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                              alt="Delete"
                              onClick={() => handleDelete(index, "shape")}
                            />
                          </TooltipWrapper>
                        </Popup>
                      )}
                    </div>
                  ) : item.name === "triangle" ? (
                    <div onClick={() => handleShowOptions(index)}>
                      {/* <img src={midSectionTriangle} height={86} alt="Triangle" /> */}
                      <ResizableIcon
                        icon="triangle"
                        color={colors[index] || "#ececec"}
                        initialSize={120}
                        id={item.id}
                      />
                      {activeIndex === index && (
                        <Popup
                          style={{
                            top: "-80px",
                            width: "250px",
                          }}
                        >
                          <div className="dropdown">
                            <TooltipWrapper
                              data-tooltip="Color Palete"
                              onClick={() => handleShowPalette(index)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/colorPalete.svg"
                                alt="colorPalete"
                              />
                            </TooltipWrapper>
                            <TooltipWrapper data-tooltip="Layers">
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/layers.svg"
                                alt="layers"
                              />
                            </TooltipWrapper>
                            <TooltipWrapper data-tooltip="Library">
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/library.svg"
                                alt="library"
                              />
                            </TooltipWrapper>

                            <TooltipWrapper
                              data-tooltip="User"
                              onClick={() => setUserDropdown(!userDropdown)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                alt="User"
                              />
                            </TooltipWrapper>
                            {userDropdown && (
                              <div className="dropdown-content">
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "Abdul Rehman")
                                  }
                                >
                                  <div className="avatar1">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">
                                      Abdul Rehman (you)
                                    </span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "John Smith")
                                  }
                                >
                                  <div className="avatar2">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">John Smith</span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div className="add-recipient">
                                  <div className="avatar3">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                  </div>
                                  <span>Add new recipient</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <TooltipWrapper
                            data-tooltip="Copy & Link"
                            onClick={() => handleAttachment(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                              alt="Attachment"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Cut (Ctrl+X)"
                            onClick={() =>
                              handleCut(index, colors[index], "shape")
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                              alt="Scissor"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Properties">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                              alt="Properties"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Copy"
                            onClick={() => handleCopy(index, colors[index])}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                              alt="Copy"
                            />
                          </TooltipWrapper>

                          <TooltipWrapper
                            data-tooltip="Duplicate"
                            onClick={() => handleDuplicate(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                              alt="Duplicate"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Delete">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                              alt="Delete"
                              onClick={() => handleDelete(index, "shape")}
                            />
                          </TooltipWrapper>
                        </Popup>
                      )}
                    </div>
                  ) : item.name === "rectangle" ? (
                    <div onClick={() => handleShowOptions(index)}>
                      {/* <img src={midSectionRectangle} height={86} alt="Rectangle" /> */}
                      <ResizableIcon
                        icon="rectangle"
                        color={colors[index] || "#ececec"}
                        initialSize={130}
                        id={item.id}
                      />
                      {activeIndex === index && (
                        <Popup
                          style={{
                            top: "-76px",
                            width: "250px",
                          }}
                        >
                          <div className="dropdown">
                            <TooltipWrapper
                              data-tooltip="Color Palete"
                              onClick={() => handleShowPalette(index)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/colorPalete.svg"
                                alt="colorPalete"
                              />
                            </TooltipWrapper>
                            <TooltipWrapper data-tooltip="Layers">
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/layers.svg"
                                alt="layers"
                              />
                            </TooltipWrapper>
                            <TooltipWrapper data-tooltip="Library">
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/library.svg"
                                alt="library"
                              />
                            </TooltipWrapper>

                            <TooltipWrapper
                              data-tooltip="User"
                              onClick={() => setUserDropdown(!userDropdown)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                alt="User"
                              />
                            </TooltipWrapper>
                            {userDropdown && (
                              <div className="dropdown-content">
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "Abdul Rehman")
                                  }
                                >
                                  <div className="avatar1">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">
                                      Abdul Rehman (you)
                                    </span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "John Smith")
                                  }
                                >
                                  <div className="avatar2">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">John Smith</span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div className="add-recipient">
                                  <div className="avatar3">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                  </div>
                                  <span>Add new recipient</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <TooltipWrapper
                            data-tooltip="Copy & Link"
                            onClick={() => handleAttachment(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                              alt="Attachment"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Cut (Ctrl+X)"
                            onClick={() =>
                              handleCut(index, colors[index], "shape")
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                              alt="Scissor"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Properties">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                              alt="Properties"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Copy"
                            onClick={() => handleCopy(index, colors[index])}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                              alt="Copy"
                            />
                          </TooltipWrapper>

                          <TooltipWrapper
                            data-tooltip="Duplicate"
                            onClick={() => handleDuplicate(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                              alt="Duplicate"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Delete">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                              alt="Delete"
                              onClick={() => handleDelete(index, "shape")}
                            />
                          </TooltipWrapper>
                        </Popup>
                      )}
                    </div>
                  ) : item.name === "square" ? (
                    <div onClick={() => handleShowOptions(index)}>
                      <ResizableIcon
                        icon="square"
                        color={colors[index] || "#ececec"}
                        initialSize={100}
                        id={item.id}
                      />
                      {activeIndex === index && (
                        <Popup
                          style={{
                            top: "-80px",
                            width: "250px",
                          }}
                        >
                          <div className="dropdown">
                            <TooltipWrapper
                              data-tooltip="Color Palete"
                              onClick={() => handleShowPalette(index)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/colorPalete.svg"
                                alt="colorPalete"
                              />
                            </TooltipWrapper>
                            <TooltipWrapper data-tooltip="Layers">
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/layers.svg"
                                alt="layers"
                              />
                            </TooltipWrapper>
                            <TooltipWrapper data-tooltip="Library">
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/library.svg"
                                alt="library"
                              />
                            </TooltipWrapper>

                            <TooltipWrapper
                              data-tooltip="User"
                              onClick={() => setUserDropdown(!userDropdown)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                alt="User"
                              />
                            </TooltipWrapper>
                            {userDropdown && (
                              <div className="dropdown-content">
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "Abdul Rehman")
                                  }
                                >
                                  <div className="avatar1">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">
                                      Abdul Rehman (you)
                                    </span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "John Smith")
                                  }
                                >
                                  <div className="avatar2">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">John Smith</span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div className="add-recipient">
                                  <div className="avatar3">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                  </div>
                                  <span>Add new recipient</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <TooltipWrapper
                            data-tooltip="Copy & Link"
                            onClick={() => handleAttachment(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                              alt="Attachment"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Cut (Ctrl+X)"
                            onClick={() =>
                              handleCut(index, colors[index], "shape")
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                              alt="Scissor"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Properties">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                              alt="Properties"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Copy"
                            onClick={() => handleCopy(index, colors[index])}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                              alt="Copy"
                            />
                          </TooltipWrapper>

                          <TooltipWrapper
                            data-tooltip="Duplicate"
                            onClick={() => handleDuplicate(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                              alt="Duplicate"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Delete">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                              alt="Delete"
                              onClick={() => handleDelete(index, "shape")}
                            />
                          </TooltipWrapper>
                        </Popup>
                      )}
                    </div>
                  ) : item.name === "Initials" ? (
                    Array.isArray(initials) && alreadyHasInitials ? (
                      typeof initialsValue === "string" &&
                      initialsValue.startsWith("data:image/") ? (
                        <img
                          src={initialsValue}
                          alt={`${item.name} Icon`}
                          style={{
                            maxWidth: "90%",
                            height: "auto",
                            display: "block",
                          }}
                        />
                      ) : (
                        <span>{initialsValue}</span>
                      )
                    ) : (
                      <>
                        <span>{item.name}</span>
                        <img
                          src={item.icon}
                          alt={`${item.name} Icon`}
                          style={{
                            height: "20px",
                            width: "auto",
                          }}
                        />
                      </>
                    )
                  ) : item.name === "Select Date" ? (
                    <>
                      <span style={{ marginRight: "44px" }}>{item.name}</span>
                      <img
                        src={item.icon}
                        alt={`${item.name} Icon`}
                        style={{
                          height: "13px",
                          width: "auto",
                          margin: "0px",
                        }}
                      />
                    </>
                  ) : item.name === "Select" ? (
                    <>
                      <span style={{ marginRight: "82px" }}>{item.name}</span>
                      <img
                        src={item.icon}
                        alt={`${item.name} Icon`}
                        style={{
                          height: "4px",
                          margin: "0px",
                        }}
                      />
                    </>
                  ) : item.name === "Company name" ? (
                    <>
                      {item.isCopied ? (
                        <TextInput
                          readOnly
                          type="text"
                          placeholder="Company Name"
                          value={companyValue[index] || item.value || ""}
                          companyActive="company"
                          onClick={() => handleShowOptions(index)}
                          onFocus={handleFocus}
                          onBlur={handleBlur}
                        />
                      ) : item.isDuplicate ? (
                        <TextInput
                          readOnly
                          type="text"
                          placeholder="Company Name"
                          value={companyValue[index]}
                          companyActive="company"
                          onClick={() => handleShowOptions(index)}
                          onFocus={handleFocus}
                          onBlur={handleBlur}
                        />
                      ) : item.isCut ? (
                        <TextInput
                          readOnly
                          type="text"
                          placeholder="Company Name"
                          value={companyValue[index] || item.value || ""}
                          companyActive="company"
                          onClick={() => handleShowOptions(index)}
                          onFocus={handleFocus}
                          onBlur={handleBlur}
                        />
                      ) : (
                        <TextInput
                          readOnly
                          type="text"
                          placeholder="Company Name"
                          value={companyValue[index]}
                          companyActive="company"
                          onClick={() => handleShowOptions(index)}
                          onFocus={handleFocus}
                          onBlur={handleBlur}
                        />
                      )}
                      {companyValue[index] === undefined && (
                        <div
                          style={{
                            position: "absolute",
                            right: "1rem", // Position the icon inside the input
                            top: "42%",
                            transform: "translateY(-50%)",
                            pointerEvents: "none", // Prevent the icon from interfering with input events
                          }}
                        >
                          <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ArrowDownGreen.svg" alt="Green Dropdown" />
                        </div>
                      )}
                      {activeIndex === index && (
                        <>
                          <Popup
                            style={{
                              top: "-42px",
                              width: "175px",
                            }}
                          >
                            <div className="dropdown">
                              <TooltipWrapper
                                data-tooltip="User"
                                onClick={() => setUserDropdown(!userDropdown)}
                              >
                                <img
                                  className="popupImg"
                                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                  alt="User"
                                />
                              </TooltipWrapper>
                              {userDropdown && (
                                <div className="dropdown-content">
                                  <div
                                    className="recipient"
                                    onClick={() =>
                                      handleRecipient(index, "Abdul Rehman")
                                    }
                                  >
                                    <div className="avatar1">
                                      <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                    </div>
                                    <div className="details">
                                      <span className="name">
                                        Abdul Rehman (you)
                                      </span>
                                      <span className="role">Signer</span>
                                    </div>
                                  </div>
                                  <div
                                    className="recipient"
                                    onClick={() =>
                                      handleRecipient(index, "John Smith")
                                    }
                                  >
                                    <div className="avatar2">
                                      <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                    </div>
                                    <div className="details">
                                      <span className="name">John Smith</span>
                                      <span className="role">Signer</span>
                                    </div>
                                  </div>
                                  <div className="add-recipient">
                                    <div className="avatar3">
                                      <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                    </div>
                                    <span>Add new recipient</span>
                                  </div>
                                </div>
                              )}
                            </div>
                            <TooltipWrapper
                              data-tooltip="Copy & Link"
                              onClick={() => handleAttachment(index)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                                alt="Attachment"
                              />
                            </TooltipWrapper>
                            <TooltipWrapper
                              data-tooltip="Cut (Ctrl+X)"
                              onClick={() =>
                                handleCut(
                                  index,
                                  companyValue[index],
                                  "company Field"
                                )
                              }
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                                alt="Scissor"
                              />
                            </TooltipWrapper>
                            <TooltipWrapper data-tooltip="Properties">
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                                alt="Properties"
                              />
                            </TooltipWrapper>
                            <TooltipWrapper
                              data-tooltip="Copy"
                              onClick={() =>
                                handleCopy(index, companyValue[index])
                              }
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                                alt="Copy"
                              />
                            </TooltipWrapper>

                            <TooltipWrapper
                              data-tooltip="Duplicate"
                              onClick={() => handleDuplicate(index)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                                alt="Duplicate"
                              />
                            </TooltipWrapper>
                            <TooltipWrapper data-tooltip="Delete">
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                                alt="Delete"
                                onClick={() =>
                                  handleDelete(index, "company Field")
                                }
                              />
                            </TooltipWrapper>
                          </Popup>
                          <CompanyInput>
                            <CompanyHeader>
                              <p>
                                {`${
                                  tempValue.length === 0 ||
                                  (tempValue.length === 1 &&
                                    tempValue[0] === "")
                                    ? "Sender"
                                    : "Client"
                                }`}{" "}
                                Company Name
                              </p>
                              <CompanyIcon>
                                <img
                                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Delete-Icon.svg"
                                  alt="Delete Icon"
                                  onClick={() => setActiveIndex(null)}
                                />
                              </CompanyIcon>
                            </CompanyHeader>
                            <CompanyInputField
                              type="text"
                              placeholder="Enter text"
                              value={tempValue[index]}
                              onChange={(e) =>
                                handleTempValue(e.target.value, index)
                              }
                              onKeyPress={(e) => handleKeyPress(e, index)}
                            />
                          </CompanyInput>
                        </>
                      )}
                    </>
                  ) : item.name === "Click to Upload a File" ||
                  item.type === "Attachment" ? (
                  item.uploadedFile ? (
                    item.fileType === "pdf" ? (
                      <>
                        <iframe
                          title='pdf'
                          src={item.uploadedFile}
                          width={item.width}
                          height={item.height}
                          style={{ border: "none" }}
                        />
                      </>
                    ) : (
                      <>
                        <StyledImage
                          src={item.uploadedFile}
                          alt="Uploaded File"
                          height={item.height}
                        />
                        <CornerToDrag />
                      </>
                    )
                  ) : (
                    <>
                      <span style={{ marginRight: "10px", fontSize: "small" }}>
                        {item.name}
                      </span>
                      <img
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                        alt={`${item.name} Icon`}
                        style={{
                          height: "12px",
                          margin: "0px",
                        }}
                      />
                    </>
                  )
                ) :  item.name === "Text" ? (
                    <>
                      <div onClick={() => handleShowOptions(index)} style={{width: '100%', height:'100%'}}>
                        {item.isAttached ? (
                          <TextField>
                            <TexttArea
                              isRecipient={item.isRecipient}
                              value={textInput[index]}
                              height={typeof item.height === "number" ? `${item.height}px` : item.height}
                              onChange={(e) => handleTextInputChange(e.target.value, index)}
                              placeholder="Enter value"
                              />
                              <TextInputsContainer>
                              {Array.from({ length: item.textInputs || 1 }).map(()=>{
                                return<div style={{display: 'flex', justifyContent:'space-between'}}>
                                <InputText type='text' placeholder="Enter value"/>
                                <InputCheckbox type="checkbox" />
                              </div>
                              })}
                              </TextInputsContainer>
                              
                            <div style={{ display: "flex", flexDirection: "row-reverse" }}>
                              <AddIconImg src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AddIcon.svg" onClick={()=>handleAddInputText(item.id)} width={15} alt="add icon"/>
                            </div>
                          </TextField>

                        ) : item.hasAttachmentButtonClicked ? (
                          <TextField>
                            <TexttArea
                              isRecipient={item.isRecipient}
                              value={textInput[index]}
                              height={typeof item.height === "number" ? `${item.height}px` : item.height}
                              onChange={(e) => handleTextInputChange(e.target.value, index)}
                              placeholder="Enter value"
                              />
                              <TextInputsContainer>
                              {Array.from({ length: item.textInputs || 1 }).map(()=>{
                                return<div style={{display: 'flex', justifyContent:'space-between'}}>
                                <InputText type='text' placeholder="Enter value"/>
                                <InputCheckbox type="checkbox" />
                              </div>
                              })}
                              </TextInputsContainer>
                              
                            <div style={{ display: "flex", flexDirection: "row-reverse" }}>
                              <AddIconImg src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AddIcon.svg" onClick={()=>handleAddInputText(item.id)} width={15} alt="add icon"/>
                            </div>
                          </TextField>

                        ) : item.isDuplicate ? (
                          <TextField>
                            <TexttArea
                              isRecipient={item.isRecipient}
                              value={textInput[index]}
                              height={typeof item.height === "number" ? `${item.height}px` : item.height}
                              onChange={(e) => handleTextInputChange(e.target.value, index)}
                              placeholder="Enter value"
                              />
                              <TextInputsContainer>
                              {Array.from({ length: item.textInputs || 1 }).map(()=>{
                                return<div style={{display: 'flex', justifyContent:'space-between'}}>
                                <InputText type='text' placeholder="Enter value"/>
                                <InputCheckbox type="checkbox" />
                              </div>
                              })}
                              </TextInputsContainer>
                              
                            <div style={{ display: "flex", flexDirection: "row-reverse" }}>
                              <AddIconImg src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AddIcon.svg" onClick={()=>handleAddInputText(item.id)} width={15} alt="add icon"/>
                            </div>
                          </TextField>

                        ) : item.isCut ? (
                          <TextField>
                            <TexttArea
                              isRecipient={item.isRecipient}
                              value={textInput[index]}
                              height={typeof item.height === "number" ? `${item.height}px` : item.height}
                              onChange={(e) => handleTextInputChange(e.target.value, index)}
                              placeholder="Enter value"
                              />
                              <TextInputsContainer>
                              {Array.from({ length: item.textInputs || 1 }).map(()=>{
                                return<div style={{display: 'flex', justifyContent:'space-between'}}>
                                <InputText type='text' placeholder="Enter value"/>
                                <InputCheckbox type="checkbox" />
                              </div>
                              })}
                              </TextInputsContainer>
                              
                            <div style={{ display: "flex", flexDirection: "row-reverse" }}>
                              <AddIconImg src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AddIcon.svg" onClick={()=>handleAddInputText(item.id)} width={15} alt="add icon"/>
                            </div>
                          </TextField>

                        ) : item.isCopied ? (
                          <TexttArea
                            isRecipient={item.isRecipient}
                            value={textInput[index] || item.value || ""}
                            onChange={(e) =>
                              handleTextInputChange(e.target.value, index)
                            }
                            style={{ paddingBottom: "16px", width: "674px" }}
                            placeholder="Enter value"
                          />
                        ) : (
                          <TextField>
                            <TexttArea
                              isRecipient={item.isRecipient}
                              value={textInput[index]}
                              height={typeof item.height === "number" ? `${item.height}px` : item.height}
                              onChange={(e) => handleTextInputChange(e.target.value, index)}
                              placeholder="Enter value"
                              />
                              <TextInputsContainer>
                              {Array.from({ length: item.textInputs || 1 }).map(()=>{
                                return<div style={{display: 'flex', justifyContent:'space-between'}}>
                                <InputText type='text' placeholder="Enter value"/>
                                <InputCheckbox type="checkbox" />
                              </div>
                              })}
                              </TextInputsContainer>
                              
                            <div style={{ display: "flex", flexDirection: "row-reverse" }}>
                              <AddIconImg src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AddIcon.svg" onClick={()=>handleAddInputText(item.id)} width={15} alt="add icon"/>
                            </div>
                          </TextField>

                        )}
                        {item.isAttached ? (
                          <>
                            <AttachementImg
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/greenAttachement.svg"
                              alt="greenAttachement"
                            />
                          </>
                        ) : (
                          item.hasAttachmentButtonClicked && (
                            <AttachementImg
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/pinkAttachement.svg"
                              alt="greenAttachement"
                            />
                          )
                        )}
                        {item.isRecipient && (
                          <RecipientSpan>{item.recipientName}</RecipientSpan>
                        )}
                        {activeIndex === index && (
                          <Popup
                            style={{
                              top: item.hasAttachmentButtonClicked
                                ? "-40px"
                                : "22px",
                            }}
                          >
                            <div className="dropdown">
                              <TooltipWrapper
                                data-tooltip="User"
                                onClick={() => setUserDropdown(!userDropdown)}
                              >
                                <img
                                  className="popupImg"
                                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                  alt="User"
                                />
                              </TooltipWrapper>
                              {userDropdown && (
                                <div className="dropdown-content">
                                  <div
                                    className="recipient"
                                    onClick={() =>
                                      handleRecipient(index, "Abdul Rehman")
                                    }
                                  >
                                    <div className="avatar1">
                                      <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                    </div>
                                    <div className="details">
                                      <span className="name">
                                        Abdul Rehman (you)
                                      </span>
                                      <span className="role">Signer</span>
                                    </div>
                                  </div>
                                  <div
                                    className="recipient"
                                    onClick={() =>
                                      handleRecipient(index, "John Smith")
                                    }
                                  >
                                    <div className="avatar2">
                                      <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                    </div>
                                    <div className="details">
                                      <span className="name">John Smith</span>
                                      <span className="role">Signer</span>
                                    </div>
                                  </div>
                                  <div className="add-recipient">
                                    <div className="avatar3">
                                      <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                    </div>
                                    <span>Add new recipient</span>
                                  </div>
                                </div>
                              )}
                            </div>
                            <TooltipWrapper
                              data-tooltip="Copy & Link"
                              onClick={() => handleAttachment(index)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                                alt="Attachment"
                              />
                            </TooltipWrapper>
                            <TooltipWrapper
                              data-tooltip="Cut (Ctrl+X)"
                              onClick={() =>
                                handleCut(index, textInput[index], "text Input")
                              }
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                                alt="Scissor"
                              />
                            </TooltipWrapper>
                            <TooltipWrapper data-tooltip="Properties">
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                                alt="Properties"
                              />
                            </TooltipWrapper>
                            <TooltipWrapper
                              data-tooltip="Copy"
                              onClick={() =>
                                handleCopy(index, textInput[index])
                              }
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                                alt="Copy"
                              />
                            </TooltipWrapper>

                            <TooltipWrapper
                              data-tooltip="Duplicate"
                              onClick={() => handleDuplicate(index)}
                            >
                              <img
                                className="popupImg"
                                src= "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                                alt="Duplicate"
                              />
                            </TooltipWrapper>
                            <TooltipWrapper data-tooltip="Delete">
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                                alt="Delete"
                                onClick={() =>
                                  handleDelete(index, "text Input")
                                }
                              />
                            </TooltipWrapper>
                          </Popup>
                        )}
                      </div>
                    </>
                  ) : item.name === "Enter Title" ? (
                    <>
                      <span style={{ marginRight: "44px" }}>Enter Title</span>
                    </>
                  ) : item.name === "popupBlack" ? (
                    <TitleDivWrapper
                      style={{
                        height: "100%",
                        width: "100%",
                        marginLeft: "32px",
                        position: "relative",
                        fontFamily: "Roboto",
                      }}
                      onClick={() => handleShowOptions(index)}
                    >
                      {item.isCopied ? (
                        <>
                          <input
                            type="text"
                            placeholder="Title"
                            value={titleBlack[index] || item.title || ""}
                            onChange={(e) =>
                              handleTitle(e.target.value, index, "Black")
                            }
                            style={{
                              fontSize: "60px",
                              fontWeight: "bold",
                              marginBottom: "8px",
                              width: "50vw",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Sub heading"
                            value={
                              subHeadingBlack[index] || item.subHeading || ""
                            }
                            onChange={(e) =>
                              handleSubHeading(e.target.value, index, "Black")
                            }
                            style={{
                              fontSize: "47px",
                              width: "50vw",
                              marginBottom: "80px",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Description"
                            value={
                              descriptionBlack[index] || item.description || ""
                            }
                            onChange={(e) =>
                              handleDescription(e.target.value, index, "Black")
                            }
                            style={{ fontSize: "40px", width: "50vw" }}
                          />
                        </>
                      ) : item.isCut ? (
                        <>
                          <input
                            type="text"
                            placeholder="Title"
                            value={titleBlack[index] || item.title || ""}
                            onChange={(e) =>
                              handleTitle(e.target.value, index, "Black")
                            }
                            style={{
                              fontSize: "60px",
                              fontWeight: "bold",
                              marginBottom: "8px",
                              width: "50vw",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Sub heading"
                            value={
                              subHeadingBlack[index] || item.subHeading || ""
                            }
                            onChange={(e) =>
                              handleSubHeading(e.target.value, index, "Black")
                            }
                            style={{
                              fontSize: "47px",
                              width: "50vw",
                              marginBottom: "80px",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Description"
                            value={
                              descriptionBlack[index] || item.description || ""
                            }
                            onChange={(e) =>
                              handleDescription(e.target.value, index, "Black")
                            }
                            style={{ fontSize: "40px", width: "50vw" }}
                          />
                        </>
                      ) : (
                        <>
                          <input
                            type="text"
                            placeholder="Title"
                            value={titleBlack[index]}
                            onChange={(e) =>
                              handleTitle(e.target.value, index, "Black")
                            }
                            style={{
                              fontSize: "60px",
                              fontWeight: "bold",
                              marginBottom: "8px",
                              width: "50vw",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Sub heading"
                            value={subHeadingBlack[index]}
                            onChange={(e) =>
                              handleSubHeading(e.target.value, index, "Black")
                            }
                            style={{
                              fontSize: "47px",
                              width: "50vw",
                              marginBottom: "80px",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Description"
                            value={descriptionBlack[index]}
                            onChange={(e) =>
                              handleDescription(e.target.value, index, "Black")
                            }
                            style={{ fontSize: "40px", width: "50vw" }}
                          />
                        </>
                      )}

                      {activeIndex === index && (
                        <Popup
                          style={{
                            transform: "translateX(160px) translateY(-60px)",
                          }}
                        >
                          <div className="dropdown">
                            <TooltipWrapper
                              data-tooltip="User"
                              onClick={() => setUserDropdown(!userDropdown)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                alt="User"
                              />
                            </TooltipWrapper>
                            {userDropdown && (
                              <div className="dropdown-content">
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "Abdul Rehman")
                                  }
                                >
                                  <div className="avatar1">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">
                                      Abdul Rehman (you)
                                    </span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "John Smith")
                                  }
                                >
                                  <div className="avatar2">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">John Smith</span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div className="add-recipient">
                                  <div className="avatar3">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                  </div>
                                  <span>Add new recipient</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <TooltipWrapper
                            data-tooltip="Copy & Link"
                            onClick={() => handleAttachment(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                              alt="Attachment"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Cut (Ctrl+X)"
                            onClick={() =>
                              handleCut(
                                index,
                                {
                                  title: titleBlack[index],
                                  subHeading: subHeadingBlack[index],
                                  description: descriptionBlack[index],
                                },
                                "popupBlack"
                              )
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                              alt="Scissor"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Properties">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                              alt="Properties"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Copy"
                            onClick={() =>
                              handleCopy(index, {
                                title: titleBlack[index],
                                subHeading: subHeadingBlack[index],
                                description: descriptionBlack[index],
                              })
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                              alt="Copy"
                            />
                          </TooltipWrapper>

                          <TooltipWrapper
                            data-tooltip="Duplicate"
                            onClick={() => handleDuplicate(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                              alt="Duplicate"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Delete">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                              alt="Delete"
                              onClick={() => handleDelete(index, "popupBlack")}
                            />
                          </TooltipWrapper>
                        </Popup>
                      )}
                    </TitleDivWrapper>
                  ) : item.name === "popupBlue" ? (
                    <TitleDivWrapper
                      style={{
                        height: "100%",
                        width: "100%",
                        marginLeft: "32px",
                        position: "relative",
                        fontFamily: "Roboto",
                      }}
                      onClick={() => handleShowOptions(index)}
                    >
                      {item.isCopied ? (
                        <>
                          <input
                            type="text"
                            placeholder="Title"
                            value={titleBlue[index] || item.title || ""}
                            onChange={(e) =>
                              handleTitle(e.target.value, index, "Blue")
                            }
                            style={{
                              fontSize: "60px",
                              fontWeight: "bold",
                              marginBottom: "8px",
                              width: "50vw",
                              textAlign: "center",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Sub heading"
                            value={
                              subHeadingBlue[index] || item.subHeading || ""
                            }
                            onChange={(e) =>
                              handleSubHeading(e.target.value, index, "Blue")
                            }
                            style={{
                              fontSize: "47px",
                              width: "50vw",
                              marginBottom: "80px",
                              textAlign: "center",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Description"
                            value={
                              descriptionBlue[index] || item.description || ""
                            }
                            onChange={(e) =>
                              handleDescription(e.target.value, index, "Blue")
                            }
                            style={{
                              fontSize: "40px",
                              width: "50vw",
                              textAlign: "center",
                            }}
                          />
                        </>
                      ) : item.isCut ? (
                        <>
                          <input
                            type="text"
                            placeholder="Title"
                            value={titleBlue[index] || item.title || ""}
                            onChange={(e) =>
                              handleTitle(e.target.value, index, "Blue")
                            }
                            style={{
                              fontSize: "60px",
                              fontWeight: "bold",
                              marginBottom: "8px",
                              width: "50vw",
                              textAlign: "center",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Sub heading"
                            value={
                              subHeadingBlue[index] || item.subHeading || ""
                            }
                            onChange={(e) =>
                              handleSubHeading(e.target.value, index, "Blue")
                            }
                            style={{
                              fontSize: "47px",
                              width: "50vw",
                              marginBottom: "80px",
                              textAlign: "center",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Description"
                            value={
                              descriptionBlue[index] || item.description || ""
                            }
                            onChange={(e) =>
                              handleDescription(e.target.value, index, "Blue")
                            }
                            style={{
                              fontSize: "40px",
                              width: "50vw",
                              textAlign: "center",
                            }}
                          />
                        </>
                      ) : (
                        <>
                          <input
                            type="text"
                            placeholder="Title"
                            value={titleBlue[index]}
                            onChange={(e) =>
                              handleTitle(e.target.value, index, "Blue")
                            }
                            style={{
                              fontSize: "60px",
                              fontWeight: "bold",
                              marginBottom: "8px",
                              width: "50vw",
                              textAlign: "center",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Sub heading"
                            value={subHeadingBlue[index]}
                            onChange={(e) =>
                              handleSubHeading(e.target.value, index, "Blue")
                            }
                            style={{
                              fontSize: "47px",
                              width: "50vw",
                              marginBottom: "80px",
                              textAlign: "center",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Description"
                            value={descriptionBlue[index]}
                            onChange={(e) =>
                              handleDescription(e.target.value, index, "Blue")
                            }
                            style={{
                              fontSize: "40px",
                              width: "50vw",
                              textAlign: "center",
                            }}
                          />
                        </>
                      )}

                      {activeIndex === index && (
                        <Popup
                          style={{
                            transform: "translateX(160px) translateY(-60px)",
                          }}
                        >
                          <div className="dropdown">
                            <TooltipWrapper
                              data-tooltip="User"
                              onClick={() => setUserDropdown(!userDropdown)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                alt="User"
                              />
                            </TooltipWrapper>
                            {userDropdown && (
                              <div className="dropdown-content">
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "Abdul Rehman")
                                  }
                                >
                                  <div className="avatar1">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">
                                      Abdul Rehman (you)
                                    </span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "John Smith")
                                  }
                                >
                                  <div className="avatar2">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">John Smith</span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div className="add-recipient">
                                  <div className="avatar3">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                  </div>
                                  <span>Add new recipient</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <TooltipWrapper
                            data-tooltip="Copy & Link"
                            onClick={() => handleAttachment(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                              alt="Attachment"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Cut (Ctrl+X)"
                            onClick={() =>
                              handleCut(
                                index,
                                {
                                  title: titleBlue[index],
                                  subHeading: subHeadingBlue[index],
                                  description: descriptionBlue[index],
                                },
                                "popupBlue"
                              )
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                              alt="Scissor"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Properties">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                              alt="Properties"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Copy"
                            onClick={() =>
                              handleCopy(index, {
                                title: titleBlue[index],
                                subHeading: subHeadingBlue[index],
                                description: descriptionBlue[index],
                              })
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                              alt="Copy"
                            />
                          </TooltipWrapper>

                          <TooltipWrapper
                            data-tooltip="Duplicate"
                            onClick={() => handleDuplicate(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                              alt="Duplicate"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Delete">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                              alt="Delete"
                              onClick={() => handleDelete(index, "popupBlue")}
                            />
                          </TooltipWrapper>
                        </Popup>
                      )}
                    </TitleDivWrapper>
                  ) : item.name === "popupYellow" ? (
                    <TitleDivWrapper
                      style={{
                        height: "100%",
                        width: "100%",
                        marginLeft: "32px",
                        position: "relative",
                        fontFamily: "Roboto",
                      }}
                      onClick={() => handleShowOptions(index)}
                    >
                      {item.isCopied ? (
                        <>
                          <input
                            type="text"
                            placeholder="Title"
                            value={titleYellow[index] || item.title || ""}
                            onChange={(e) =>
                              handleTitle(e.target.value, index, "Yellow")
                            }
                            style={{
                              fontSize: "60px",
                              fontWeight: "bold",
                              marginBottom: "8px",
                              width: "50vw",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Sub heading"
                            value={
                              subHeadingYellow[index] || item.subHeading || ""
                            }
                            onChange={(e) =>
                              handleSubHeading(e.target.value, index, "Yellow")
                            }
                            style={{
                              fontSize: "47px",
                              width: "50vw",
                              marginBottom: "80px",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Description"
                            value={
                              descriptionYellow[index] || item.description || ""
                            }
                            onChange={(e) =>
                              handleDescription(e.target.value, index, "Yellow")
                            }
                            style={{
                              fontSize: "40px",
                              width: "50vw",
                              textAlign: "center",
                            }}
                          />
                        </>
                      ) : item.isCut ? (
                        <>
                          <input
                            type="text"
                            placeholder="Title"
                            value={titleYellow[index] || item.title || ""}
                            onChange={(e) =>
                              handleTitle(e.target.value, index, "Yellow")
                            }
                            style={{
                              fontSize: "60px",
                              fontWeight: "bold",
                              marginBottom: "8px",
                              width: "50vw",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Sub heading"
                            value={
                              subHeadingYellow[index] || item.subHeading || ""
                            }
                            onChange={(e) =>
                              handleSubHeading(e.target.value, index, "Yellow")
                            }
                            style={{
                              fontSize: "47px",
                              width: "50vw",
                              marginBottom: "80px",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Description"
                            value={
                              descriptionYellow[index] || item.description || ""
                            }
                            onChange={(e) =>
                              handleDescription(e.target.value, index, "Yellow")
                            }
                            style={{
                              fontSize: "40px",
                              width: "50vw",
                              textAlign: "center",
                            }}
                          />
                        </>
                      ) : (
                        <>
                          <input
                            type="text"
                            placeholder="Title"
                            value={titleYellow[index]}
                            onChange={(e) =>
                              handleTitle(e.target.value, index, "Yellow")
                            }
                            style={{
                              fontSize: "60px",
                              fontWeight: "bold",
                              marginBottom: "8px",
                              width: "50vw",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Sub heading"
                            value={subHeadingYellow[index]}
                            onChange={(e) =>
                              handleSubHeading(e.target.value, index, "Yellow")
                            }
                            style={{
                              fontSize: "47px",
                              width: "50vw",
                              marginBottom: "80px",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Description"
                            value={descriptionYellow[index]}
                            onChange={(e) =>
                              handleDescription(e.target.value, index, "Yellow")
                            }
                            style={{
                              fontSize: "40px",
                              textAlign: "center",
                              width: "50vw",
                            }}
                          />
                        </>
                      )}

                      {activeIndex === index && (
                        <Popup
                          style={{
                            transform: "translateX(160px) translateY(-60px)",
                          }}
                        >
                          <div className="dropdown">
                            <TooltipWrapper
                              data-tooltip="User"
                              onClick={() => setUserDropdown(!userDropdown)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                alt="User"
                              />
                            </TooltipWrapper>
                            {userDropdown && (
                              <div className="dropdown-content">
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "Abdul Rehman")
                                  }
                                >
                                  <div className="avatar1">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">
                                      Abdul Rehman (you)
                                    </span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "John Smith")
                                  }
                                >
                                  <div className="avatar2">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">John Smith</span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div className="add-recipient">
                                  <div className="avatar3">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                  </div>
                                  <span>Add new recipient</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <TooltipWrapper
                            data-tooltip="Copy & Link"
                            onClick={() => handleAttachment(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                              alt="Attachment"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Cut (Ctrl+X)"
                            onClick={() =>
                              handleCut(
                                index,
                                {
                                  title: titleYellow[index],
                                  subHeading: subHeadingYellow[index],
                                  description: descriptionYellow[index],
                                },
                                "popupYellow"
                              )
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                              alt="Scissor"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Properties">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                              alt="Properties"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Copy"
                            onClick={() =>
                              handleCopy(index, {
                                title: titleYellow[index],
                                subHeading: subHeadingYellow[index],
                                description: descriptionYellow[index],
                              })
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                              alt="Copy"
                            />
                          </TooltipWrapper>

                          <TooltipWrapper
                            data-tooltip="Duplicate"
                            onClick={() => handleDuplicate(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                              alt="Duplicate"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Delete">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                              alt="Delete"
                              onClick={() => handleDelete(index, "popupYellow")}
                            />
                          </TooltipWrapper>
                        </Popup>
                      )}
                    </TitleDivWrapper>
                  ) : item.name === "popupPink" ? (
                    <TitleDivWrapper
                      style={{
                        height: "100%",
                        width: "100%",
                        marginLeft: "32px",
                        position: "relative",
                        fontFamily: "Roboto",
                      }}
                      onClick={() => handleShowOptions(index)}
                    >
                      {item.isCopied ? (
                        <>
                          <input
                            type="text"
                            placeholder="Title"
                            value={titlePink[index] || item.title || ""}
                            onChange={(e) =>
                              handleTitle(e.target.value, index, "Pink")
                            }
                            style={{
                              fontSize: "60px",
                              fontWeight: "bold",
                              marginBottom: "8px",
                              width: "50vw",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Sub heading"
                            value={
                              subHeadingPink[index] || item.subHeading || ""
                            }
                            onChange={(e) =>
                              handleSubHeading(e.target.value, index, "Pink")
                            }
                            style={{
                              fontSize: "47px",
                              width: "50vw",
                              marginBottom: "80px",
                            }}
                          />
                        </>
                      ) : item.isCut ? (
                        <>
                          <input
                            type="text"
                            placeholder="Title"
                            value={titlePink[index] || item.title || ""}
                            onChange={(e) =>
                              handleTitle(e.target.value, index, "Pink")
                            }
                            style={{
                              fontSize: "60px",
                              fontWeight: "bold",
                              marginBottom: "8px",
                              width: "50vw",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Sub heading"
                            value={
                              subHeadingPink[index] || item.subHeading || ""
                            }
                            onChange={(e) =>
                              handleSubHeading(e.target.value, index, "Pink")
                            }
                            style={{
                              fontSize: "47px",
                              width: "50vw",
                              marginBottom: "80px",
                            }}
                          />
                        </>
                      ) : (
                        <>
                          <input
                            type="text"
                            placeholder="Title"
                            value={titlePink[index]}
                            onChange={(e) =>
                              handleTitle(e.target.value, index, "Pink")
                            }
                            style={{
                              fontSize: "60px",
                              width: "50vw",
                              fontWeight: "bold",
                              marginBottom: "8px",
                            }}
                          />
                          <input
                            type="text"
                            placeholder="Sub heading"
                            value={subHeadingPink[index]}
                            onChange={(e) =>
                              handleSubHeading(e.target.value, index, "Pink")
                            }
                            style={{
                              fontSize: "47px",
                              width: "50vw",
                              marginBottom: "80px",
                            }}
                          />
                        </>
                      )}

                      {activeIndex === index && (
                        <Popup
                          style={{
                            transform: "translateX(160px) translateY(-60px)",
                          }}
                        >
                          <div className="dropdown">
                            <TooltipWrapper
                              data-tooltip="User"
                              onClick={() => setUserDropdown(!userDropdown)}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                alt="User"
                              />
                            </TooltipWrapper>
                            {userDropdown && (
                              <div className="dropdown-content">
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "Abdul Rehman")
                                  }
                                >
                                  <div className="avatar1">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">
                                      Abdul Rehman (you)
                                    </span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "John Smith")
                                  }
                                >
                                  <div className="avatar2">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">John Smith</span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div className="add-recipient">
                                  <div className="avatar3">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                  </div>
                                  <span>Add new recipient</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <TooltipWrapper
                            data-tooltip="Copy & Link"
                            onClick={() => handleAttachment(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                              alt="Attachment"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Cut (Ctrl+X)"
                            onClick={() =>
                              handleCut(
                                index,
                                {
                                  title: titlePink[index],
                                  subHeading: subHeadingPink[index],
                                  description: descriptionYellow[index],
                                },
                                "popupPink"
                              )
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                              alt="Scissor"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Properties">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                              alt="Properties"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Copy"
                            onClick={() =>
                              handleCopy(index, {
                                title: titlePink[index],
                                subHeading: titlePink[index],
                                description: descriptionYellow[index],
                              })
                            }
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                              alt="Copy"
                            />
                          </TooltipWrapper>

                          <TooltipWrapper
                            data-tooltip="Duplicate"
                            onClick={() => handleDuplicate(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                              alt="Duplicate"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Delete">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                              alt="Delete"
                              onClick={() => handleDelete(index, "popupPink")}
                            />
                          </TooltipWrapper>
                        </Popup>
                      )}
                    </TitleDivWrapper>
                  ) : item.name === "Radio Options" ? (
                    <RadioButtonsContainer
                      onClick={() => handleShowOptions(index)}
                    >
                      {Array.from({ length: item.numberOfOptions || 2 }).map(
                        (_, optionIndex) => {
                          const radioId = `radio-${index}-${optionIndex}`;
                          return (
                            <RadioWrapper key={optionIndex}>
                              <HiddenRadio
                                id={radioId}
                                name={`radio-group-${index}`}
                                checked={item.selectedButton === radioId}
                                onChange={() =>
                                  handleRadioSelect(index, radioId)
                                }
                              />
                              <CustomRadio />
                            </RadioWrapper>
                          );
                        }
                      )}
                      <FontAwesomeIcon
                        icon={faPlus}
                        style={{ color: "black", cursor: "pointer" }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleAddRadioOption(item.id);
                        }}
                      />
                      {activeIndex === index && (
                        <Popup
                          style={{
                            top: "28px",
                            left: "28px",
                            width: "175px",
                          }}
                        >
                          <div className="dropdown">
                            <TooltipWrapper
                              data-tooltip="User"
                              onClick={(e) => {
                                e.stopPropagation();
                                setUserDropdown(!userDropdown);
                              }}
                            >
                              <img
                                className="popupImg"
                                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/userIconn.svg"
                                alt="User"
                              />
                            </TooltipWrapper>
                            {userDropdown && (
                              <div className="dropdown-content">
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "Abdul Rehman")
                                  }
                                >
                                  <div className="avatar1">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">
                                      Abdul Rehman (you)
                                    </span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div
                                  className="recipient"
                                  onClick={() =>
                                    handleRecipient(index, "John Smith")
                                  }
                                >
                                  <div className="avatar2">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/A.svg" />
                                  </div>
                                  <div className="details">
                                    <span className="name">John Smith</span>
                                    <span className="role">Signer</span>
                                  </div>
                                </div>
                                <div className="add-recipient">
                                  <div className="avatar3">
                                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whiteUserIcon.svg" />
                                  </div>
                                  <span>Add new recipient</span>
                                </div>
                              </div>
                            )}
                          </div>
                          <TooltipWrapper
                            data-tooltip="Copy & Link"
                            onClick={() => handleAttachment(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/attachmentIcon+(2).svg"
                              alt="Attachment"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Cut (Ctrl+X)"
                            onClick={() => handleCut(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/scissorIcon.svg"
                              alt="Scissor"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Properties">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/toolIcon.svg"
                              alt="Properties"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper
                            data-tooltip="Copy"
                            onClick={() => handleCopy(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/copyIconn.svg"
                              alt="Copy"
                            />
                          </TooltipWrapper>

                          <TooltipWrapper
                            data-tooltip="Duplicate"
                            onClick={() => handleDuplicate(index)}
                          >
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/duplicateIcon.svg"
                              alt="Duplicate"
                            />
                          </TooltipWrapper>
                          <TooltipWrapper data-tooltip="Delete">
                            <img
                              className="popupImg"
                              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dustbinIcon.svg"
                              alt="Delete"
                              onClick={() => handleDelete(index)}
                            />
                          </TooltipWrapper>
                        </Popup>
                      )}
                    </RadioButtonsContainer>
                  ) : item.name === "Checkbox" ? (
                    <div
                      style={{
                        width: "20px",
                        height: "20px",
                        border: "1px solid black",
                        backgroundColor: "white",
                        borderRadius: "2px",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        cursor: "pointer",
                      }}
                    >
                      <input
                        type="checkbox"
                        style={{
                          width: "20px",
                          height: "14px",
                          border: "1px solid #10898f",
                          borderRadius: "2px",
                          outline: "none",
                          appearance: "none",
                        }}
                      />
                    </div>
                  ) : (
                    <>
                      <img
                        src={item.icon}
                        alt={`${item.name} Icon`}
                        style={{
                          height:
                            item.name === "Signature"
                              ? "14px"
                              : item.name === "Stamp"
                              ? "19px"
                              : "14px",
                          width: "auto",
                        }}
                      />
                      {item.name}
                    </>
                  )}
                </DroppedItem>
              );
            })}
            </>
            )}
        </PageContainer>
      ))}
      {activeAttachmentItem && (
          <AttachmentUpload
            onFileUpload={handleFileUploadComplete}
            item={activeAttachmentItem}
            onClose={() => setActiveAttachmentItem(null)}
            onUpload={(uploadedFile) => {
              setDroppedItems((prevItems) =>
                prevItems.map((item) =>
                  item.id === activeAttachmentItem.id
                    ? { ...item, uploadedFile }
                    : item
                )
              );
              setActiveAttachmentItem(null);
            }}
          />
        )}
    </MiddleContainer>
  );
};

export default MiddleSection;
