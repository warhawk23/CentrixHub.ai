import React, { useState } from "react";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCaretDown } from "@fortawesome/free-solid-svg-icons";
import ColorPaletteSidebar from "./ColorPaletteSidebar";
import Recipients from './Recipients';

const SidebarContainer = styled.div`
  background-color: white;
  border-right: 1px solid #ddd;
  height: 79vh;
  padding: 0px 5px;
  display: flex;
  flex-direction: row;
  gap: 0px;
  overflow-y: auto;
  box-sizing: border-box;
`;

const SidebarFillableSection = styled.div`
  margin-bottom: 5px;
`;
const SidebarBlocksSection = styled.div`
  margin-bottom: 5px;
`;

const SectionTitle = styled.div`
  font-size: 14px;
  font-weight: 400;
  margin-bottom: 10px;
  color: rgba(87, 98, 114, 1);
`;

const SidebarAutoFillButton = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #f7be2f;
  padding: 2px 3px;
  font-size: 8px;
  width: 82px;
  height: 32px;
  border-radius: 3px;
  cursor: pointer;
  position: relative;

  &:hover .names {
    display: grid;
  }
  .names {
    position: absolute;
    background-color: white;
    z-index: 10;
    padding: 6px 12px;
    box-shadow: -2px 4px 16.7px 2px #0000002e;
    width: 112px;
    transform: translateY(46px);
    border-radius: 8px;
    display: none;
  }
  .sender-name {
    font-size: small;
    padding: 6px;
    border-radius: 4px;
    &:hover {
      background-color: #e9ecef;
    }
  }
`;
const SidebarFillableButton = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #c72c88;
  padding: 2px 3px;
  font-size: 8px;
  border-radius: 3px;
  cursor: pointer;
  position: relative;
  width: 82px;
  height: 32px;

  &:hover {
    background-color: #e9ecef;
  }

  .initials {
    position: absolute;
    z-index: 10;
    background-color: white;
    border: 1px solid #dcdcdc;
    border-radius: 6px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    padding: 10px 8px;
    width: 178px;
    left: 0%;
    top: 100%;
    display: none;
  }
  &:hover .initials {
    display: grid;
  }
  .initialCol {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 4px;
    row-gap: 10px;
    padding: 6px;
    cursor: pointer; /* Make the row clickable */
    transition: background-color 0.3s ease;
  }
  .initialCol:hover {
    border-radius: 4px;
    background: #eae9e9; /* Background color on hover */
    padding: 6px;
  }

  .column {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .column div {
    background-color: #f5f5f5;
    text-align: center;
    padding: 5px;
    border-radius: 4px;
    font-size: 10px;
    color: #b3b3b3;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }

  .single {
    display: flex;
    justify-content: center;
    align-items: center;
    text-decoration: underline;
    background-color: #f5f5f5;
    border-radius: 4px;
    font-size: 14px;
    font-weight: 500;
    color: #b3b3b3;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  }

  .radioButtons {
    display: none;
    position: absolute;
    background: white;
    border: 1px solid #dcdcdc;
    border-radius: 6px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    padding: 8px;
    top: 100%;
    left: 0%;
    z-index: 10;
    width: 110px;
  }

  .radioRow {
    display: flex;
    align-items: center;
    margin-bottom: 4px;
    padding: 0px 6px; /* Adds spacing between rows */
    width: 98px;
    img {
      height: 16px;
      padding: 4px 2px;
      cursor: pointer;
      transition: background-color 0.3s ease; /* Smooth hover transition */
    }
  }

  .radioRow:last-child {
    margin-bottom: 0; /* Remove margin for the last row */
  }

  .radioRow:hover {
    border-radius: 4px;
    background: #eae9e9; /* Background color on hover */
  }

  &:hover .radioButtons {
    display: block;
  }
  .checkboxes {
    display: none;
    position: absolute;
    background: white;
    border: 1px solid #dcdcdc;
    border-radius: 6px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    padding: 10px;
    top: 100%;
    left: 0%;
    z-index: 10;
    width: 100px;
  }

  .checkboxRow {
    display: flex;
    align-items: center;
    margin-bottom: 4px; /* Adds spacing between rows */
    cursor: pointer; /* Make the row clickable */
    transition: background-color 0.3s ease; /* Smooth hover transition */
  }

  .checkboxRow img {
    width: 16px; /* Set size of the checkbox icons */
    height: 16px;
    padding: 4px;
  }

  .checkboxRow:hover {
    border-radius: 4px;
    background: #eae9e9; /* Background color on hover */
  }

  .checkboxRow:last-child {
    margin-bottom: 0; /* Remove margin for the last row */
  }

  &:hover .checkboxes {
    display: block;
  }

  .dropdown-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    position: absolute;
    z-index: 10;
    right: -14%;
    top: 90%;
    gap: 4px;
    background-color: white;
    border: 1px solid #dcdcdc;
    border-radius: 6px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    padding: 10px;
    width: 180px;
    display: none;
  }
  &:hover .dropdown-container {
    display: grid;
  }

  .dropdown div {
    width: 82%;
    padding: 4px;
    font-size: 12px;
    font-weight: 500;
    color: #b3b3b3;
    padding-left: 8px;
    appearance: none;
    cursor: pointer; /* Make the row clickable */
    transition: background-color 0.3s ease; /* Smooth hover transition */
  }
  .dropdown:hover {
    border-radius: 4px;
    background: #eae9e9; /* Background color on hover */
  }

  .dropdown div div {
    background: #f5f5f5;
  }
  .dropdown div div.caret-icon {
    display: flex;
    justify-content: space-between;
    margin-bottom: 4px;
    padding-right: 4px;
    border-radius: 4px;
  }
  .title {
    position: absolute;
    padding: 6px;
    background: white;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    width: 180px;
    right: 0%;
    top: 100%;
    display: none;
    z-index: 100;
  }
  .title-popup {
    position: absolute;
    background-color: white;
    border: 1px solid #ddd;
    border-radius: 5px;
    padding: 5px;
    gap: 5px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    width: 198px;
    height: 230px;
    top: -200px; /* Adjust position below the button */
    left: -115px; /* Align left */
    z-index: 100;
  }

  .popup-row {
    display: flex;
    justify-content: space-between;
  }

  .popup-box {
    margin: 4px;
    width: 50%;
    height: 95px;
    border-radius: 4px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: white;
    font-size: 9px;
    padding: 5px;
  }

  .popup-box.black {
    background-color: white;
    border: 1px solid black;
    color: black;
    position: relative; /* Allows precise positioning of child elements */
    height: 95px; /* Adjust the height of the box as needed */
    padding: 5px; /* Padding for inner spacing */
  }

  .popup-title-black {
    position: absolute;
    top: 40%;
    left: 5px;
    transform: translateY(-50%);
    font-size: 14px;
    font-weight: bold;
    margin: 0;
    text-align: left;
  }

  .popup-subtitle-black {
    position: absolute;
    top: calc(30% + 20px);
    left: 5px;
    font-size: 11px;
    font-weight: 500;
    margin: 0;
    text-align: left;
  }

  .popup-description-black {
    position: absolute;
    bottom: 10px;
    left: 5px;
    font-size: 9px;
    font-weight: 400;
    margin: 0;
    text-align: left;
  }

  .popup-box.blue {
    background-color: #63c7ed;
    border: 1px solid #63c7ed;
    color: white;
    position: relative;
    height: 95px;
    padding: 5px;
  }
  .popup-title-blue {
    position: absolute;
    top: 20%;
    left: 25px;
    transform: translateY(-50%);
    font-size: 14px;
    font-weight: bold;
    color: white;
    margin: 0;
    text-align: left;
  }

  .popup-subtitle-blue {
    position: absolute;
    top: calc(14% + 20px);
    left: 12px;
    font-size: 11px;
    font-weight: 500;
    color: white;
    margin: 0;
    text-align: left;
  }

  .popup-description-blue {
    position: absolute;
    bottom: 10px;
    left: 18px;
    font-size: 9px;
    font-weight: 400;
    color: white;
    margin: 0;
    text-align: left;
  }

  /* Yellow Box */
  .popup-box.yellow {
    background-color: #f7be2f;
    border: 1px solid #f7be2f;
    color: black;
    position: relative; /* Allows precise positioning of child elements */
    height: 95px; /* Adjust the height of the box as needed */
    padding: 5px;
  }
  .popup-title-yellow {
    position: absolute;
    top: 20%;
    left: 7px;
    transform: translateY(-50%);
    font-size: 14px;
    font-weight: bold;
    color: #3b3b3b; /* Darker shade for contrast */
    margin: 0;
    text-align: left;
  }

  .popup-subtitle-yellow {
    position: absolute;
    top: calc(12% + 20px);
    left: 7px;
    font-size: 11px;
    font-weight: 500;
    color: #3b3b3b; /* Darker shade for contrast */
    margin: 0;
    text-align: left;
  }

  .popup-description-yellow {
    position: absolute;
    bottom: 33px;
    left: 25px;
    font-size: 9px;
    font-weight: 400;
    color: #3b3b3b;
    margin: 0;
    text-align: left;
  }

  .popup-box.pink {
    background-color: #f8b2db;
    border: 1px solid #f8b2db;
    color: white;
    position: relative; /* Allows precise positioning of child elements */
    height: 95px; /* Adjust the height of the box as needed */
    padding: 5px;
  }
  .popup-title-pink {
    position: absolute;
    top: 65%;
    left: 5px;
    transform: translateY(-50%);
    font-size: 14px;
    font-weight: bold;
    color: white;
    margin: 0;
    text-align: left;
  }

  .popup-subtitle-pink {
    position: absolute;
    top: calc(65% + 12px);
    left: 5px;
    font-size: 11px;
    font-weight: 500;
    color: white;
    margin: 0;
    text-align: left;
  }

  .title div {
    padding: 4px;
  }
  .title div.row1 {
    cursor: pointer; /* Make the row clickable */
    transition: background-color 0.3s ease;
  }
  .title div.row1:hover {
    background-color: #eae9e9;
    padding: 6px;
    border-radius: 4px;
  }
  .title div div {
    margin-bottom: 6px;
    color: #b3b3b3;
    background: #f2f2f2;
    border-radius: 4px;
    font-size: 10px;
  }
  .title div div:last-child {
    margin-bottom: 0; /* Remove margin for the last row */
  }
  &:hover .title {
    display: grid;
  }
  .company {
    position: absolute;
    padding: 6px 6px 6px 6px;
    background: white;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    width: 174px;
    left: 0%;
    bottom: 100%;
    color: #b3b3b3;
    z-index: 10;
    display: none;
  }
  .company div.row1 {
    cursor: pointer; /* Make the row clickable */
    transition: background-color 0.3s ease;
  }
  .company div.row1:hover {
    background-color: #eae9e9;
    padding: 6px;
    border-radius: 4px;
  }
  .company div {
    padding: 4px;
  }

  .company div div {
    margin-bottom: 6px;
    color: #b3b3b3;
    background: #f2f2f2;
    border-radius: 4px;
    font-size: 10px;
  }
  .company div div:last-child {
    margin-bottom: 0; /* Remove margin for the last row */
  }
  &:hover .company {
    display: grid;
  }
`;
const SidebarAutoFillSection = styled.div`
  margin-bottom: 5px;
`;
const FieldsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 7px;
`;
const SidebarBlocksButton = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #10898f;
  padding: 2px 3px;
  position: relative;
  border-radius: 3px;
  font-size: 8px;
  cursor: pointer;
  min-width: 82px;
  min-height: 32px;
  &:hover {
    background-color: #e9ecef;
  }
  .table {
    position: absolute;
    background: white;
    border: 1px solid #dcdcdc;
    border-radius: 6px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    padding: 4px 10px;
    bottom: 100%;
    right: -17%;
    align-items: center;
    flex-direction: column;
    z-index: 10;
    width: 180px;
    display: none;
  }
  .table div {
    margin-bottom: 4px;
    cursor: pointer; /* Make the row clickable */
    transition: background-color 0.3s ease;
    width: 178px;
    text-align: center;
  }
  .table div:hover {
    background: #eae9e9;
    padding: 4px 8px;
    border-radius: 4px;
  }
  .table div:last-child {
    margin-bottom: 0; /* Remove margin for the last row */
  }
  &:hover .table {
    display: flex;
  }
  .shapes {
    position: absolute;
    background: white;
    border: 1px solid #dcdcdc;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    border-radius: 6px;
    padding: 4px 4px;
    top: 100%;
    z-index: 10;
    width: 142px;
    right: 0%;
    display: none;
  }
  .images {
    position: absolute;
    background: white;
    border: 1px solid #dcdcdc;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    border-radius: 6px;
    padding: 4px 4px;
    top: 100%;
    z-index: 10;
    width: 142px;
    right: 0%;
    display: none;
  }
  .images div.row1 {
    margin-bottom: 4px;
  }
  .shapesIcon {
    display: inline-block;
    position: relative;
    padding: 6px; /* Add padding for spacing */
    transition: background-color 0.3s ease; /* Smooth background transition */
  }
  .shapesIcon:hover {
    background-color: #d8f0f1; /* Background color when hovered */
    border-radius: 5px; /* Optional: rounded corners */
  }
  &:hover .images {
    display: grid;
  }
  &:hover .shapes {
    display: grid;
  }
`;
const Name = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 12px;
  margin-left: 8px;
  font: Roboto;
  max-width: 38px;
`;
const SidebarIcon = styled.img`
  height: 14px;
`;
const DropDownIcon = styled.img`
  position: absolute;
  height: 4px;
  right: 6px;
  top: 20px;
`;
const ArrowDown = styled.img`
  height: 10px;
  width: 10px;
`;
const LeftMenu = styled.div`
  width: 2.5%;
  border-right: 1px solid #ddd;
  padding: 10px 8px 5px 5px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px 10px;
`;
const ImageShapeInsideIcon = styled.img`
  position: absolute;
  top: 35%;
  right: 43%;
`;
const ImageShapeInsideText = styled.span`
  right: 25%;
  left: 25%;
  bottom: 25%;
  position: absolute;
  font-size: 3px;
  text-align: center;
`;
const ShapeContaineronHover = styled.div`
  display: flex;
  padding: 5px;
  align-items: center;
  border-radius: 5px;
  &:hover,
  &:focus {
    background-color: rgba(242, 242, 242, 1);
  }
`;
const ShapeIconContainerOnHover = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3px;
  width: 30px;
`;
const ShapeNameOnHover = styled.span`
  font-size: 13px;
  margin-right: 8px;
`;
const Divider = styled.div`
  width: 1px;
  background-color: #ddd;
`;

const ColorPaletteSidebarContainer=styled.div`
  flex: 1;
  background-color: white;
  padding: 7px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-sizing: border-box;
  max-height: 100vh; /* Restrict height to viewport */
  overflow-y: auto; /* Add scrollbar for overflow content */
  scrollbar-width: thin; /* For Firefox */
  scrollbar-color: #10898f #f0f0f0; /* Scrollbar colors for Firefox */

  /* Custom scrollbar for WebKit browsers (Chrome, Safari) */
  &::-webkit-scrollbar {
    width: 8px; /* Width of the scrollbar */
  }

  &::-webkit-scrollbar-track {
    background: #f0f0f0; /* Scrollbar track color */
  }

  &::-webkit-scrollbar-thumb {
    background-color: #10898f; /* Scrollbar thumb color */
    border-radius: 4px; /* Round corners */
  }

  &::-webkit-scrollbar-thumb:hover {
    background-color: #0a6771; /* Darker color on hover */
  }
`;


const MainSidebar = styled.div`
  flex: 1;
  background-color: white;
  padding: 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-sizing: border-box;
  max-height: 100vh; /* Restrict height to viewport */
  overflow-y: auto; /* Add scrollbar for overflow content */
  scrollbar-width: thin; /* For Firefox */
  scrollbar-color: #10898f #f0f0f0; /* Scrollbar colors for Firefox */

  /* Custom scrollbar for WebKit browsers (Chrome, Safari) */
  &::-webkit-scrollbar {
    width: 8px; /* Width of the scrollbar */
  }

  &::-webkit-scrollbar-track {
    background: #f0f0f0; /* Scrollbar track color */
  }

  &::-webkit-scrollbar-thumb {
    background-color: #10898f; /* Scrollbar thumb color */
    border-radius: 4px; /* Round corners */
  }

  &::-webkit-scrollbar-thumb:hover {
    background-color: #0a6771; /* Darker color on hover */
  }
`;

const TopSection = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 7px;
  cursor: pointer;
  margin-bottom: 5px;
  border: 1px solid #576272;
  font-weight: bold;
`;
const LeftMenuIcon = styled.img`
  height: 14px;
  padding-left: 2px;
`;
const OnlineIndicator = styled.img`
  height: 12px;
`;
const NameWrapper = styled.div`
  display: flex;
  align-items: center;
  font-size: 13px;
  gap: 10px;
`;

const UserList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 10px;
`;

const UserItem = styled.div`
  display: flex;
  align-items: center;
  margin: 10px 0;
  cursor: pointer;
  justify-content: space-between;
  border-radius: 5px;
`;
const DropdownContent = styled.div`
  position: absolute;
  top: 18%;
  left: 4%;
  background: white;
  gap: 10px;
  padding: 10px;
  border: 1px solid black;
  border-top: none;
  border-radius: 0px 0px 5px 5px;
  z-index: 1000; /* Ensures the dropdown appears above other elements */
  width: 19.31%; /* Matches the width of the TopSection */
  max-height: 200px;
  overflow-y: auto;
  display: ${({ show }) => (show ? "block" : "none")};
`;
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background-color: white;
  border-radius: 10px;
  padding: 20px;
  width: 37%;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
`;

const ModalHeader = styled.h3`
  margin-bottom: 20px;
  color: #10898f;
`;

const FormField = styled.div`
  margin-bottom: 15px;
`;

const Input = styled.input`
  width: 94%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 14px;
  &:focus {
    border-color: #10898f;
    outline: none;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 14px;
  color: ${({ value }) =>
    value === ""
      ? "RGBA(170, 170, 170, 1)"
      : "black"}; /* Apply color based on selection */
  &:focus {
    border-color: #10898f;
    outline: none;
  }
`;

const ModalActions = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
`;

const CancelButton = styled.button`
  padding: 8px 20px;
  background-color: #ddd;
  border: none;
  border-radius: 5px;
  cursor: pointer;
`;

const SendInviteButton = styled.button`
  padding: 8px 20px;
  background-color: #10898f;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
`;
const FormRow = styled.div`
  display: flex;
  gap: 0px 20px;
  width: 100%;
`;

const HalfInput = styled.input`
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 5px;
  font-size: 14px;
  &:focus {
    border-color: #10898f;
    outline: none;
  }
`;
const FormFieldWithLabel = styled.div`
  margin-bottom: 15px;
  display: flex;
  flex-direction: column;
`;
const Label = styled.label`
  margin-bottom: 5px;
  font-size: 14px;
  color: #aaaaaa;
`;
const MenuWrapper = styled.div`
  border-left: ${({ isActive }) => (isActive ? "2px solid #c72c88" : "")};
  padding-right: 5px;
`;
const SidebarButtonRow = styled.div`
  display: flex;
  gap: 10px;
  margin-bottom: 10px;
`;
const Sidebar = ({ setDroppedItems , openModal, users, setActiveComponent}) => {
  const [showTitlePopup, setShowTitlePopup] = useState(false);

  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(users[0]);
  const [activeIcon, setActiveIcon] = useState("SettingsIcon");
  const [showRecipients, setShowRecipients] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    role: "",
  });

  const handleFieldClick = (fieldName, icon) => {
    const droppedData = { name: fieldName, type: fieldName, icon: icon }; // Simulate the dropped data
    const x = 20; // Default X position for added items
    const y = 20; // Default Y position for added items
    const pageIndex = 0; // Adjust pageIndex as needed
    handleAddField(droppedData, x, y, pageIndex);
  };
  const handleAddField = (droppedData, x, y, pageIndex) => {
    const itemHeight =
      droppedData.name === "Signature"
        ? 74
        : droppedData.name === "Initials"
        ? 122
        : droppedData.name === "Stamp"
        ? 100
        : droppedData.name === "Select Date"
        ? 23
        : droppedData.name === "Enter text"
        ? 23
        : droppedData.name === "Select"
        ? 23
        : droppedData.name === "Text"
        ? 64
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
        : 27;

    const itemWidth =
      droppedData.name === "Signature"
        ? 276
        : droppedData.name === "Initials"
        ? 170
        : droppedData.name === "Stamp"
        ? 132
        : droppedData.name === "Select Date"
        ? 150
        : droppedData.name === "Select"
        ? 150
        : droppedData.name === "Text"
        ? 684
        : droppedData.name === "Enter text"
        ? 150
        : droppedData.name === "Enter Title"
        ? 132
        : droppedData.name === "Company name"
        ? 150
        : droppedData.name === "Click to Upload a File"
        ? 150
        : droppedData.name === "Radio Options"
        ? 81
        : droppedData.name === "Checkbox"
        ? 27
        : 150;

    const screenWidth = 800; // Replace with your actual screen/container width
    const margin = 10; // Margin between fields

    setDroppedItems((prevItems) => {
      if (droppedData.id) {
        // Update the position of an existing item
        return prevItems.map((item) =>
          item.id === droppedData.id ? { ...item, x, y, pageIndex } : item
        );
      } else {
        let newItem = {
          ...droppedData,
          x,
          y,
          width: itemWidth,
          height: itemHeight,
          pageIndex,
          id: Math.random().toString(36).substr(2, 9), // Unique ID for new item
        };

        let newX = x;
        let newY = y;

        // Iterate over existing items to handle overlap
        for (const item of prevItems) {
          // Check for overlap
          const isOverlapping = (
            x1,
            y1,
            width1,
            height1,
            x2,
            y2,
            width2,
            height2
          ) => {
            return (
              x1 < x2 + width2 &&
              x1 + width1 > x2 &&
              y1 < y2 + height2 &&
              y1 + height1 > y2
            );
          };

          while (
            isOverlapping(
              newX,
              newY,
              newItem.width,
              newItem.height,
              item.x,
              item.y,
              item.width,
              item.height
            )
          ) {
            newX += itemWidth + margin; // Move right
            if (newX + itemWidth > screenWidth) {
              // If newX exceeds screen width, wrap to next row
              newX = 20; // Reset X to start
              newY += itemHeight + margin; // Move down to next row
            }
          }
        }

        // Update newItem with adjusted positions
        newItem = { ...newItem, x: newX, y: newY };

        return [...prevItems, newItem];
      }
    });
  };

  const handleDragStart = (e, block) => {
    e.dataTransfer.setData("application/json", JSON.stringify(block));
    e.dataTransfer.effectAllowed = "move";
    console.log("blocked Item", block);
  };
  const handleActive = (iconName) => {
    setActiveIcon(iconName);
    // When UserAvatarIcon is clicked
    if (iconName === "UserAvatarIcon") {
      setShowRecipients(true);
      // Optional: If you want to pass this to a parent component
      if (setActiveComponent) {
        setActiveComponent('Recipients');
      }
    } else {
      setShowRecipients(false);
    }
  };
  console.log(activeIcon);
  return (
    <SidebarContainer>
      <LeftMenu>
        <MenuWrapper
          isActive={activeIcon === "SettingsIcon"}
          onClick={() => handleActive("SettingsIcon")}
        >
          <LeftMenuIcon
              src={activeIcon === "SettingsIcon" ? "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/SettingsIcon.svg" : "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/InActiveSettingsIcon.svg"}
              alt="Settings Icon"/>  
        </MenuWrapper>
        <MenuWrapper
          isActive={activeIcon === "UserAvatarIcon"}
          onClick={() => handleActive("UserAvatarIcon")}
        >
          <LeftMenuIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/UserAvatarIcon.svg"  alt="User Avatar Icon" />
        </MenuWrapper>
        <MenuWrapper
          isActive={activeIcon === "PaletteIcon"}
          onClick={() => handleActive("PaletteIcon")}
        >
          <LeftMenuIcon
              src={activeIcon === "PaletteIcon" ? "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ActivePaletteIcon.svg" : "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PaletteIcon.svg"}
              alt="Palette Icon"/>  
        </MenuWrapper>
      </LeftMenu>
      <Divider />
      {activeIcon === "SettingsIcon" && <MainSidebar>
        <TopSection onClick={() => setDropdownVisible(!dropdownVisible)}>
          <NameWrapper>
            <OnlineIndicator src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/OnlineIndicatorIcon.svg" alt="Online" />
            {selectedUser}
          </NameWrapper>
          <ArrowDown src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ArrowDownIcon.svg" alt="Toggle Dropdown" />
        </TopSection>
        <DropdownContent show={dropdownVisible}>
          {users.map((user, index) => (
            <UserItem
              key={index}
              onClick={() => {
                setSelectedUser(user);
                setDropdownVisible(false);
              }}
            >
              <NameWrapper>{user}</NameWrapper>
            </UserItem>
          ))}
          <UserItem>
            <NameWrapper onClick={openModal}>+ Add User</NameWrapper>
          </UserItem>
        </DropdownContent>
        
        <SidebarBlocksSection>
          <SectionTitle>BLOCK FIELDS</SectionTitle>
          <FieldsGrid>
            <SidebarBlocksButton
              onClick={() => handleFieldClick("Text", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TextIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Text",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TextIcon.svg",
                  name: "Text",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TextIcon.svg" alt="Text Icon" /> <Name>Text</Name>
            </SidebarBlocksButton>
            <SidebarBlocksButton
              onClick={() => handleFieldClick("Image", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ImageIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Image",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ImageIcon.svg",
                  name: "Image",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ImageIcon.svg" alt="Image Icon" />
              <Name>Image</Name>
              <DropDownIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropIcon.svg" alt="Drop Down Icon" />
              <div className="images">
                <div
                  className="row1"
                  style={{ display: "flex", justifyContent: "space-around" }}
                >
                  <div
                    className="shapesIcon"
                    onClick={() => handleFieldClick("squaree", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Square.svg")}
                    draggable
                    onDragStart={(e) => {
                      e.stopPropagation(); // Prevent the event from bubbling to the parent
                      handleDragStart(e, {
                        type: "squaree",
                        icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Square.svg",
                        name: "squaree",
                      });
                    }}
                  >
                    <img height={37} src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Square.svg" alt="square" />
                    <ImageShapeInsideIcon
                      height={6}
                      src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ImgIcon.svg"
                      alt="img icon"
                    />
                    <ImageShapeInsideText>
                      {" "}
                      Click to upload an image
                    </ImageShapeInsideText>
                  </div>
                  <div
                    className="shapesIcon"
                    onClick={() => handleFieldClick("circlee", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Circle.svg")}
                    draggable
                    onDragStart={(e) => {
                      e.stopPropagation(); // Prevent the event from bubbling to the parent
                      handleDragStart(e, {
                        type: "circlee",
                        icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Circle.svg",
                        name: "circlee",
                      });
                    }}
                  >
                    <img height={37} src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Circle.svg" alt="circle" />
                    <ImageShapeInsideIcon
                      height={6}
                      src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ImgIcon.svg"
                      alt="img icon"
                    />
                    <ImageShapeInsideText>
                      {" "}
                      Click to upload an image
                    </ImageShapeInsideText>
                  </div>
                </div>
                <div
                  style={{ display: "flex", justifyContent: "space-around" }}
                >
                  <div
                    className="shapesIcon"
                    onClick={() => handleFieldClick("rectanglee", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Rectangle.svg")}
                    draggable
                    onDragStart={(e) => {
                      e.stopPropagation(); // Prevent the event from bubbling to the parent
                      handleDragStart(e, {
                        type: "rectanglee",
                        icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Rectangle.svg",
                        name: "rectanglee",
                      });
                    }}
                  >
                    <img height={37} src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Rectangle.svg" alt="rectangle" />
                    <ImageShapeInsideIcon
                      height={6}
                      src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ImgIcon.svg"
                      alt="img icon"
                    />
                    <ImageShapeInsideText>
                      {" "}
                      Click to upload an image
                    </ImageShapeInsideText>
                  </div>
                  <div
                    className="shapesIcon"
                    onClick={() => handleFieldClick("trianglee", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Triangle.svg")}
                    draggable
                    onDragStart={(e) => {
                      e.stopPropagation(); // Prevent the event from bubbling to the parent
                      handleDragStart(e, {
                        type: "trianglee",
                        icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Triangle.svg",
                        name: "trianglee",
                      });
                    }}
                  >
                    <img height={37} src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Triangle.svg" alt="triangle" />
                    <ImageShapeInsideIcon
                      height={6}
                      src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ImgIcon.svg"
                      alt="img icon"
                    />
                    <ImageShapeInsideText>
                      {" "}
                      Click to upload an image
                    </ImageShapeInsideText>
                  </div>
                </div>
              </div>
            </SidebarBlocksButton>

            <SidebarBlocksButton
              onClick={() => handleFieldClick("Video", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/VideoIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Video",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/VideoIcon.svg",
                  name: "Video",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/VideoIcon.svg" alt="Video Icon" />{" "}
              <Name>Video </Name>
            </SidebarBlocksButton>
            <SidebarBlocksButton
              onClick={() => handleFieldClick("Shapes", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ShapesIcon.svg")}
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ShapesIcon.svg" alt="Shapes Icon" />
              <Name>Shapes</Name>
              <DropDownIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropIcon.svg" alt="Drop Down Icon" />
              <div className="shapes">
                <ShapeContaineronHover
                  draggable
                  onClick={() => {
                    handleFieldClick("square", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/SquareShape.svg");
                  }}
                  onDragStart={(e) => {
                    e.stopPropagation(); // Prevent the event from bubbling to the parent
                    handleDragStart(e, {
                      type: "square",
                      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/SquareShape.svg",
                      name: "square",
                    });
                  }}
                >
                  <ShapeIconContainerOnHover>
                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/SquareShape.svg" height={15} alt="Square Shape" />
                  </ShapeIconContainerOnHover>
                  <ShapeNameOnHover>Square</ShapeNameOnHover>
                </ShapeContaineronHover>
                <ShapeContaineronHover
                  draggable
                  onClick={() => {
                    handleFieldClick("circle", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PricingAutoFillIcon.svg");
                  }}
                  onDragStart={(e) => {
                    e.stopPropagation(); // Prevent the event from bubbling to the parent
                    handleDragStart(e, {
                      type: "circle",
                      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CircleShape.svg",
                      name: "circle",
                    });
                  }}
                >
                  <ShapeIconContainerOnHover>
                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CircleShape.svg" height={15} alt="Circle Shape" />
                  </ShapeIconContainerOnHover>
                  <ShapeNameOnHover>Circle</ShapeNameOnHover>
                </ShapeContaineronHover>
                <ShapeContaineronHover
                  draggable
                  onClick={() => {
                    handleFieldClick(" Rectangle", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Rectangle.svg");
                  }}
                  onDragStart={(e) => {
                    e.stopPropagation(); // Prevent the event from bubbling to the parent
                    handleDragStart(e, {
                      type: "rectangle",
                      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Rectangle.svg",
                      name: "rectangle",
                    });
                  }}
                >
                  <ShapeIconContainerOnHover>
                    <img
                      src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/RectangleShape.svg"
                      height={15}
                      alt="Rectangle Shape"
                    />
                  </ShapeIconContainerOnHover>
                  <ShapeNameOnHover>Rectangle</ShapeNameOnHover>
                </ShapeContaineronHover>
                <ShapeContaineronHover
                  draggable
                  onClick={() => {
                    handleFieldClick("triangle", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TriangleShape.svg");
                  }}
                  onDragStart={(e) => {
                    e.stopPropagation(); // Prevent the event from bubbling to the parent
                    handleDragStart(e, {
                      type: "triangle",
                      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TriangleShape.svg",
                      name: "triangle",
                    });
                  }}
                >
                  <ShapeIconContainerOnHover>
                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TriangleShape.svg" height={15} alt="Triangle Shape" />
                  </ShapeIconContainerOnHover>
                  <ShapeNameOnHover>Triangle</ShapeNameOnHover>
                </ShapeContaineronHover>
              </div>
            </SidebarBlocksButton>

            <SidebarBlocksButton
              onClick={() => handleFieldClick("Table", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TableIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Table",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TableIcon.svg",
                  name: "Table",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TableIcon.svg" alt="Table Icon" />

              <Name>Table</Name>
              <DropDownIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropIcon.svg" alt="Drop Down Icon" />

              <div className="table">
                <div
                  onClick={() => handleFieldClick("Table1", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TableIcon.svg")}
                  draggable
                  onDragStart={(e) => {
                    e.stopPropagation(); // Prevent the event from bubbling to the parent
                    handleDragStart(e, {
                      type: "Table1",
                      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TableIcon.svg",
                      name: "Table1",
                    });
                  }}
                >
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/table1.svg"  alt="" />
                </div>
                <div
                  onClick={() => handleFieldClick("Table2", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TableIcon.svg")}
                  draggable
                  onDragStart={(e) => {
                    e.stopPropagation(); // Prevent the event from bubbling to the parent
                    handleDragStart(e, {
                      type: "Table2",
                      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TableIcon.svg",
                      name: "Table2",
                    });
                  }}
                >
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/table2.svg"  alt="" />
                </div>
                <div
                  onClick={() => handleFieldClick("Table3", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TableIcon.svg")}
                  draggable
                  onDragStart={(e) => {
                    e.stopPropagation(); // Prevent the event from bubbling to the parent
                    handleDragStart(e, {
                      type: "Table3",
                      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TableIcon.svg",
                      name: "Table3",
                    });
                  }}
                >
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/table3.svg" alt="" />
                </div>
              </div>
            </SidebarBlocksButton>
            <SidebarBlocksButton
              onClick={() =>
                handleFieldClick("Table of Contents", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ContenTableIcon.svg")
              }
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Table of Contents",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ContenTableIcon.svg",
                  name: "Table of Contents",
                })
              }
            >
              <SidebarIcon
                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ContenTableIcon.svg"
                alt="Table of Contents Icon"
              />
              <Name>Table of Contents</Name>
            </SidebarBlocksButton>

            <SidebarFillableButton
              style={{ border: "1px solid #10898f" }}
              onClick={() => handleFieldClick("Checkbox", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CheckBoxIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Checkbox",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CheckBoxIcon.svg",
                  name: "Checkbox",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CheckBoxIcon.svg" alt="Checkbox Icon" />

              <Name>Checkbox</Name>
              <DropDownIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropIcon.svg" alt="Drop Down Icon" />

              <div className="checkboxes">
                <div
                  className="checkboxRow"
                  onClick={() => handleFieldClick("checkboxRow", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CheckBoxIcon.svg")}
                  draggable
                  onDragStart={(e) =>
                    handleDragStart(e, {
                      type: "checkboxRow",
                      name: "checkboxRow",
                    })
                  }
                >
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CheckBoxIcon.svg" alt="checkbox Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CheckBoxIcon.svg" alt="checkbox Icon" />
                </div>
                <div
                  className="checkboxRow"
                  onClick={() => handleFieldClick("checkboxRow", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CheckBoxIcon.svg")}
                  draggable
                  onDragStart={(e) =>
                    handleDragStart(e, {
                      type: "checkboxRow",
                      name: "checkboxRow",
                    })
                  }
                >
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CheckBoxIcon.svg" alt="checkbox Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CheckBoxIcon.svg" alt="checkbox Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CheckBoxIcon.svg" alt="checkbox Icon" />
                </div>
                <div
                  className="checkboxRow"
                  onClick={() => handleFieldClick("checkboxRow", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CheckBoxIcon.svg")}
                  draggable
                  onDragStart={(e) =>
                    handleDragStart(e, {
                      type: "checkboxRow",
                      name: "checkboxRow",
                    })
                  }
                >
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CheckBoxIcon.svg" alt="checkbox Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CheckBoxIcon.svg" alt="checkbox Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CheckBoxIcon.svg" alt="checkbox Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CheckBoxIcon.svg" alt="checkbox Icon" />
                </div>
              </div>
            </SidebarFillableButton>
            <SidebarFillableButton
              style={{ border: "1px solid #10898f" }}
              onClick={() => handleFieldClick("Radio Options", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorRadio.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Radio Options",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorRadio.svg",
                  name: "Radio Options",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/RadioButtonIcon.svg" alt="Radio Button Icon" />{" "}
              <Name>Radio Buttons</Name>
              <DropDownIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropIcon.svg" alt="Drop Down Icon" />
              <div className="radioButtons">
                <div className="radioRow">
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radioIcons.svg" alt="radio Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radioIcons.svg" alt="radio Icon" />
                </div>
                <div className="radioRow">
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radioIcons.svg" alt="radio Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radioIcons.svg" alt="radio Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radioIcons.svg" alt="radio Icon" />
                </div>
                <div className="radioRow">
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radioIcons.svg" alt="radio Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radioIcons.svg" alt="radio Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radioIcons.svg" alt="radio Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radioIcons.svg" alt="radio Icon" />
                </div>
                <div className="radioRow">
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radioIcons.svg" alt="radio Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radioIcons.svg" alt="radio Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radioIcons.svg" alt="radio Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radioIcons.svg" alt="radio Icon" />
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radioIcons.svg" alt="radio Icon" />
                </div>
              </div>
            </SidebarFillableButton>

            <SidebarBlocksButton
              onClick={() => handleFieldClick("Attachment", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AttachmentIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Attachment",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AttachmentIcon.svg",
                  name: "Attachement",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AttachmentIcon.svg" alt="Attachment Icon" />{" "}
              <Name>Attachment</Name>
            </SidebarBlocksButton>
            <SidebarBlocksButton
              onClick={() => handleFieldClick("Title", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TitleIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "text",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TitleIcon.svg",
                  name: "Title",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TitleIcon.svg" alt="Title Icon" />{" "}
              <Name>Title</Name>
            </SidebarBlocksButton>
          </FieldsGrid>
        </SidebarBlocksSection>
        <SidebarFillableSection>
          <SectionTitle>FILLABLE FIELDS</SectionTitle>
          <FieldsGrid>
            <SidebarFillableButton
              onClick={() => handleFieldClick("Signature", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorSignature.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Signature",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorSignature.svg",
                  name: "Signature",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/SignatureIcon.svg" alt="Signature Icon" />

              <Name>Signature</Name>
              <DropDownIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropIcon.svg" alt="Drop Down Icon" />
            </SidebarFillableButton>
            <SidebarFillableButton
              onClick={() => handleFieldClick("Initials", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/InitialIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Initials",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/InitialIcon.svg",
                  name: "Initials",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/InitialIcon.svg" alt="Initials Icon" />{" "}
              <Name>Initials</Name>
            </SidebarFillableButton>

            <SidebarFillableButton
              onClick={() => handleFieldClick("Company name", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CompanyIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Company name",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CompanyIcon.svg",
                  name: "Company name",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CompanyIcon.svg" alt="Company Icon" />

              <Name>Company</Name>
              <DropDownIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropIcon.svg" alt="Drop Down Icon" />

              <div className="company">
                <div
                  className="row1"
                  onClick={() => handleFieldClick("Company1", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorDropdown.svg")}
                  draggable
                  onDragStart={(e) => {
                    e.stopPropagation(); // Prevent the event from bubbling to the parent
                    handleDragStart(e, {
                      type: "Company1",
                      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorDropdown.svg",
                      name: "Company1",
                    });
                  }}
                >
                  <span> x</span>
                  <div style={{ height: "0px" }}></div>
                  <div style={{ width: "78px" }}>Name</div>
                  <div style={{ width: "78px" }}>Company</div>
                </div>
                <div
                  className="row1"
                  onClick={() => handleFieldClick("Company2", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorDropdown.svg")}
                  draggable
                  onDragStart={(e) => {
                    e.stopPropagation(); // Prevent the event from bubbling to the parent
                    handleDragStart(e, {
                      type: "Comapny2",
                      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorDropdown.svg",
                      name: "Company2",
                    });
                  }}
                >
                  <span>x</span>
                  <div style={{ height: "0px" }}></div>
                  <div style={{ width: "78px" }}>Name</div>
                  <div style={{ width: "78px" }}>Company</div>
                </div>
                <div
                  className="row1"
                  onClick={() => handleFieldClick("Company3", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorDropdown.svg")}
                  draggable
                  onDragStart={(e) => {
                    e.stopPropagation(); // Prevent the event from bubbling to the parent
                    handleDragStart(e, {
                      type: "Comapny3",
                      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorDropdown.svg",
                      name: "Company3",
                    });
                  }}
                >
                  <span>x</span>
                  <div style={{ height: "0px" }}></div>
                  <div style={{ width: "78px" }}>Name</div>
                  <div style={{ width: "78px" }}>Company</div>
                </div>
              </div>
            </SidebarFillableButton>
            <SidebarFillableButton
              onClick={() => handleFieldClick("Enter text", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AIIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Text Field",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AIIcon.svg",
                  name: "Enter text",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/AIIcon.svg" alt="Text Field Icon" />{" "}
              <Name>Text Field</Name>
            </SidebarFillableButton>

            <SidebarFillableButton
              onClick={() => handleFieldClick("Stamp", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorStamp.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Stamp",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorStamp.svg",
                  name: "Stamp",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/StampIcon.svg"  alt="Stamp Icon" />

              <Name>Stamp</Name>
              <DropDownIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropIcon.svg"  alt="Drop Down Icon" />
            </SidebarFillableButton>
            <SidebarFillableButton
              onClick={() => handleFieldClick("Date", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DateIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Select Date",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DateIcon.svg",
                  name: "Select Date",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DateIcon.svg"  alt="Date Icon" /> <Name>Date</Name>
            </SidebarFillableButton>

            <SidebarFillableButton
              onClick={() => handleFieldClick("Card Details", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CreditCardIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Card Details",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CreditCardIcon.svg",
                  name: "Card Details",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CreditCardIcon.svg"  alt="Card Details Icon" />

              <Name>Card Details</Name>
              <DropDownIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropIcon.svg"  alt="Drop Down Icon" />
            </SidebarFillableButton>
            <SidebarFillableButton
              onClick={() => handleFieldClick("Select", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropdownIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Select",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropdownIcon.svg",
                  name: "Select",
                })
              }
            >
              <div style={{ position: "relative" }}>
                <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropdownIcon.svg"  alt="Dropdown Icon" />
                <img
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropDownTriangle.svg" 
                  style={{ position: "absolute", right: "5px", top: "5px" }}
                  alt="triangle"
                />
              </div>
              <Name>Drop Down</Name>
              <DropDownIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropIcon.svg"  alt="Drop Down Icon" />

              <div className="dropdown-container">
                {/* Row 1 */}
                <div
                  className="dropdown"
                  onClick={() => handleFieldClick("Dropdown1", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorDropdown.svg")}
                  draggable
                  onDragStart={(e) => {
                    e.stopPropagation(); // Prevent the event from bubbling to the parent
                    handleDragStart(e, {
                      type: "Dropdown1",
                      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorDropdown.svg",
                      name: "Dropdown1",
                    });
                  }}
                >
                  <div>
                    <div className="caret-icon">
                      <div></div>
                      <FontAwesomeIcon icon={faCaretDown} />
                    </div>
                    <div>Option 1</div>
                    <div>Option 2</div>
                  </div>
                </div>
                <div
                  className="dropdown"
                  onClick={() => handleFieldClick("Dropdown2", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorDropdown.svg")}
                  draggable
                  onDragStart={(e) => {
                    e.stopPropagation(); // Prevent the event from bubbling to the parent
                    handleDragStart(e, {
                      type: "Dropdown2",
                      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorDropdown.svg",
                      name: "Dropdown2",
                    });
                  }}
                >
                  <div>
                    <div className="caret-icon">
                      <div></div>
                      <FontAwesomeIcon icon={faCaretDown} />
                    </div>
                    <div>Option 1</div>
                    <div>Option 2</div>
                    <div>Option 3</div>
                  </div>
                </div>

                {/* Row 2 */}
                <div
                  className="dropdown"
                  onClick={() => handleFieldClick("Dropdown3", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorDropdown.svg")}
                  draggable
                  onDragStart={(e) => {
                    e.stopPropagation(); // Prevent the event from bubbling to the parent
                    handleDragStart(e, {
                      type: "Dropdown3",
                      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorDropdown.svg",
                      name: "Dropdown3",
                    });
                  }}
                >
                  <div>
                    <div className="caret-icon">
                      <div></div>
                      <FontAwesomeIcon icon={faCaretDown} />
                    </div>
                    <div>Option 1</div>
                    <div>Option 2</div>
                    <div>Option 3</div>
                    <div>Option 4</div>
                    <div>Option 5</div>
                  </div>
                </div>
                <div
                  className="dropdown"
                  onClick={() => handleFieldClick("Dropdown4", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorDropdown.svg")}
                  draggable
                  onDragStart={(e) => {
                    e.stopPropagation(); // Prevent the event from bubbling to the parent
                    handleDragStart(e, {
                      type: "Dropdown4",
                      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/editorDropdown.svg",
                      name: "Dropdown4",
                    });
                  }}
                >
                  <div>
                    <div className="caret-icon">
                      <div></div>
                      <FontAwesomeIcon icon={faCaretDown} />
                    </div>
                    <div>Option 1</div>
                    <div>Option 2</div>
                    <div>Option 3</div>
                    <div>Option 4</div>
                  </div>
                </div>
              </div>
            </SidebarFillableButton>

            {/*  
            
          <SidebarFillableButton
            onClick={() => handleFieldClick("Click to Upload a File", UploadIcon)}
            draggable
            onDragStart={(e) =>
              handleDragStart(e, {
                type: "Click to Upload a File",
                icon: UploadIcon,
                name: "Click to Upload a File",
              })
            }
          >
            <SidebarIcon src={UserIcon} alt="Collect Files Icon" /> Collect
            Files
          </SidebarFillableButton>
           */}

            <SidebarFillableButton
              onClick={() => handleFieldClick("Enter Pricing", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/BagIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Enter Pricing",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/BagIcon.svg",
                  name: "Enter Pricing",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/BagIcon.svg"  alt="Pricing" /> <Name>Pricing</Name>
            </SidebarFillableButton>
            <SidebarFillableButton
              onClick={() => handleFieldClick("Enter Title", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/BagIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Enter Title",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/BagIcon.svg",
                  name: "Enter Title",
                })
              }
              onMouseEnter={() => setShowTitlePopup(true)}
              onMouseLeave={() => setShowTitlePopup(false)}
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/BagIcon.svg"  alt="Title Icon" />

              <Name>Title</Name>
              <DropDownIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropIcon.svg"  alt="Drop Down Icon" />

              {showTitlePopup && (
                <div className="title-popup">
                  <div className="popup-row">
                    <div
                      className="popup-box black"
                      onClick={() => handleFieldClick("popupBlack", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/BagIcon.svg")}
                      draggable
                      onDragStart={(e) => {
                        e.stopPropagation(); // Prevent the event from bubbling to the parent
                        handleDragStart(e, {
                          type: "popupBlack",
                          icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/BagIcon.svg",
                          name: "popupBlack",
                        });
                      }}
                    >
                      <div className="popup-title-black">Title</div>
                      <div className="popup-subtitle-black">Sub heading</div>
                      <div className="popup-description-black">Description</div>
                    </div>
                    <div
                      className="popup-box blue"
                      onClick={() => handleFieldClick("popupBlue", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/BagIcon.svg")}
                      draggable
                      onDragStart={(e) => {
                        e.stopPropagation(); // Prevent the event from bubbling to the parent
                        handleDragStart(e, {
                          type: "popupBlue",
                          icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/BagIcon.svg",
                          name: "popupBlue",
                        });
                      }}
                    >
                      <div className="popup-title-blue">Title</div>
                      <div className="popup-subtitle-blue">Sub heading</div>
                      <div className="popup-description-blue">Description</div>
                    </div>
                  </div>
                  <div className="popup-row">
                    <div
                      className="popup-box yellow"
                      onClick={() => handleFieldClick("popupYellow", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/BagIcon.svg")}
                      draggable
                      onDragStart={(e) => {
                        e.stopPropagation(); // Prevent the event from bubbling to the parent
                        handleDragStart(e, {
                          type: "popupYellow",
                          icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/BagIcon.svg",
                          name: "popupYellow",
                        });
                      }}
                    >
                      <div className="popup-title-yellow">Title</div>
                      <div className="popup-subtitle-yellow">Sub heading</div>
                      <div className="popup-description-yellow">
                        Description
                      </div>
                    </div>
                    <div
                      className="popup-box pink"
                      onClick={() => handleFieldClick("popupPink", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/BagIcon.svg")}
                      draggable
                      onDragStart={(e) => {
                        e.stopPropagation(); // Prevent the event from bubbling to the parent
                        handleDragStart(e, {
                          type: "popupPink",
                          icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/BagIcon.svg",
                          name: "popupPink",
                        });
                      }}
                    >
                      <div className="popup-title-pink">Title</div>
                      <div className="popup-subtitle-pink">Sub heading</div>
                    </div>
                  </div>
                </div>
              )}
            </SidebarFillableButton>
          </FieldsGrid>
        </SidebarFillableSection>
        <SidebarAutoFillSection>
          <SectionTitle>AUTOFILL FIELDS</SectionTitle>
          <FieldsGrid>
            <SidebarAutoFillButton
              onClick={() => handleFieldClick("Enter Name", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/NameIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Enter Name",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/NameIcon.svg",
                  name: "Enter Name",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/NameIcon.svg"  alt="Name Icon" />

              <Name>Name</Name>
              <DropDownIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropIcon.svg"  alt="Drop Down Icon" />
              <div className="names">
                <div
                  className="sender-name"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleFieldClick("Sender name", "");
                  }}
                  draggable
                  onDragStart={(e) =>
                    handleDragStart(e, {
                      type: "Sender name",
                      name: "Sender name",
                    })
                  }
                >
                  Sender name
                </div>
                <div
                  className="sender-name"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleFieldClick("Client name", "");
                  }}
                  draggable
                  onDragStart={(e) =>
                    handleDragStart(e, {
                      type: "Client name",
                      name: "Client name",
                    })
                  }
                >
                  Client name
                </div>
              </div>
            </SidebarAutoFillButton>
            <SidebarAutoFillButton
              onClick={() =>
                handleFieldClick("Enter Company Name", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CompanyAutoFillIcon.svg")
              }
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Enter Company Name",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CompanyAutoFillIcon.svg",
                  name: "Enter Company Name",
                })
              }
            >
              <SidebarIcon
                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CompanyAutoFillIcon.svg" 
                alt="Company AutoFill Icon"
              />

              <Name>Company</Name>
              <DropDownIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropIcon.svg"  alt="Drop Down Icon" />
            </SidebarAutoFillButton>

            <SidebarAutoFillButton
              onClick={() => handleFieldClick("Enter Date", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DateAutoFillIcon.svg")}
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Enter Date",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DateAutoFillIcon.svg",
                  name: "Enter Date",
                })
              }
            >
              <SidebarIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DateAutoFillIcon.svg"  alt="Date Icon" />{" "}
              <Name>Date</Name>
            </SidebarAutoFillButton>
            <SidebarAutoFillButton
              onClick={() =>
                handleFieldClick("Enter Pricing", "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PricingAutoFillIcon.svg")
              }
              draggable
              onDragStart={(e) =>
                handleDragStart(e, {
                  type: "Enter Pricing",
                  icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PricingAutoFillIcon.svg",
                  name: "Enter Pricing",
                })
              }
            >
              <SidebarIcon
                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PricingAutoFillIcon.svg" 
                alt="Pricing AutoFill Icon"
              />{" "}
              <Name>Pricing</Name>
            </SidebarAutoFillButton>
          </FieldsGrid>
        </SidebarAutoFillSection>
      </MainSidebar>}
      {activeIcon === "PaletteIcon" && (
        <ColorPaletteSidebarContainer>
          <ColorPaletteSidebar />
        </ColorPaletteSidebarContainer>
      )}
      {activeIcon === "UserAvatarIcon" && showRecipients && (
        <MainSidebar>
          <Recipients />
        </MainSidebar>
      )}
      {/* ... other rendering logic ... */}
    </SidebarContainer>
  );
};

export default Sidebar;
