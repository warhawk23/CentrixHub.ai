import React, { useState, useEffect } from "react";
import styled, { createGlobalStyle } from "styled-components";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import icon1 from "../../../../Assets/UserIcon.svg";
import pencilIcon from "./Assets/pencilIcon.svg";
import Cookies from "js-cookie";
import axios from "axios";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { CustomizationModalOverlay, CustomizationModalContent } from "./Modal";

import {
  faArrowDownUpAcrossLine,
  faBars,
  faEllipsisH,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import addPlus from "./Assets/Add_Plus.svg";
import icon2 from "./Assets/pencilIcon.svg";
import icon3 from "./Assets/Group 293.svg";
import icon5 from "./Assets/radio.svg";
import icon6 from "./Assets/Group 302.svg";
import descriptionImg from "./Assets/description.svg";
import CustomDropdown from "./CustomDropdown";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

import UpdateIcon from "../../../../Assets/UpdateIcon.svg";
import Congratsicon from "../../../../Assets/Congrats-icon.png";
import Crossicon from "../../../../Assets/Cross-icon.png";
import WarningIcon from "../../../../Assets/WarningIcon.svg";
import { toast, ToastContainer } from "react-toastify";
import textBox from "./Assets/text-box.svg";
import menuBar from "./Assets/menu-bar.svg";
import fullName from "./Assets/full-name.svg";
import address from "./Assets/address.svg";
import files from "./Assets/files.svg";
import socialLinks from "./Assets/social-links.svg";
import textArea from "./Assets/text-area.svg";
import radioButton from "./Assets/radio-button.svg";
import email from "./Assets/email.svg";
import time from "./Assets/time.svg";
import image from "./Assets/Image.svg";
import range from "./Assets/range.svg";

import checkListIcon from "./Assets/Checkbox_Check.svg";
import descriptionBox from "./Assets/description-box.svg";
import checklist from "./Assets/checklist.svg";
import phone from "./Assets/phone.svg";
import date from "./Assets/date.svg";
import linkResource from "./Assets/link-resource.svg";
import signature from "./Assets/signature.svg";
import closeIcon from "./Assets/closeIcon.svg";
import optionIcon from "./Assets/optionMinus.svg";

const Icondiv = styled.div`
  background-color: red;
  position: relative;
  top: -17px;
`;

const Crossimage = styled.img`
  width: 15.91px;
  height: 15.91px;
  float: right;
`;

const FormContainer = styled.div`
font-family : 'Roboto';
  margin-top: 1.5rem;
  padding:  1rem 2rem 2rem 2rem ;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 900px;
  height:80vh;
  overflow-y: auto;
  min-height: 1000px
  margin: 0 auto;
  `;
const Header = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
`;
const FormTitle = styled.div`
  font-size: 1rem;
  font-weight: bold;
  margin: 0;
  height: 22px;
  display: flex;
  margin-top: 4px;
`;
const FieldsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(
    auto-fit,
    minmax(300px, 1fr)
  ); /* Adjust column width */
  gap: 2px; /* Add spacing between fields */
  list-style-type: none;
  padding: 0;
`;
const ClienComp = styled.button`
  outline: none;
  border: 1px solid #10898f;
  color: white;
  height: 32px;
  background: #10898f;
  border-radius: 6px;
  font-size: smaller;
  margin-left: 8px;
  cursor: pointer;
  width: 64px;
  font-size: small;
`;
const FieldBtn = styled.button`
  outline: none;
  border: 1px solid #10898f;
  color: ${({ primary }) => (primary ? "white" : "#10898f")};
  height: 7vh;
  background: ${({ primary }) => (primary ? "#10898f" : "white")};
  font-size: smaller;
  cursor: pointer;
  width: 34%;
  font-size: small;
  margin: 10px 0px;
`;
const Icons = styled.img`
  margin-right: 16px;
  height: 12px;
  width: 14px;
`;
const BarIcon = styled(FontAwesomeIcon)`
  margin-right: 16px;
  height: 12px;
  width: 14px;
  color: lightgray;
`;

const DraggableField = styled.div`
  display: flex;
  flex-direction: column;
  position: relative; /* Needed to position the icon */
  margin-bottom: 16px; /* Add spacing between fields */

  &:hover .ellipsis-icon {
    visibility: visible; /* Show the icon on hover */
  }
  &:hover .arrow-icon {
    visibility: visible; /* Show the icon on hover */
  }
`;
const EllipsisIcon = styled(FontAwesomeIcon)`
  visibility: hidden; /* Initially hidden */
  position: absolute;
  top: 0px; /* Adjust position */
  right: 60px;
  color: lightgray;
  font-size: 1rem;
  cursor: pointer;
`;
const ArrowUpDown = styled(FontAwesomeIcon)`
  visibility: hidden; /* Initially hidden */
  position: absolute;
  top: 6px; /* Adjust position */
  left: -20px;
  color: lightgray;
  font-size: 10px;
  cursor: pointer;
`;
const CloseButtonWrapper = styled.button`
  width: 10%;
  background: none;
  border: none;
  color: grey;
`;
const CloseButton = styled.button`
  position: absolute;
  top: 0.3rem;
  right: 13rem;
  background: none;
  border: none;
  color: black;
  font-size: 1.5rem;
  cursor: pointer;
  margin-bottom: 10px;
  &:hover {
    color: black;
  }
`;
const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
`;
const ModalContent = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 8px;
  text-align: center;
  width: 909px;
  height: 433px;
`;
const ModalButton = styled.button`
  margin: 0.5rem;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  &:hover {
    opacity: 0.8;
  }
`;
const SaveButton = styled(ModalButton)`
  background: white;
  color: #10898f;
  border: 1px solid #10898f;
  background-color: white;
  padding: 8px 35px;
  border-radius: 6px;
  width: 165px;
  height: 37px;
`;
const DiscardButton = styled(ModalButton)`
  border: 1px solid #f44336;
  background-color: white;
  padding: 8px 35px;
  color: #f44336;
  width: 165px;
  height: 37px;
  border-radius: 6px;
`;
const SuccessModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
`;
const SuccessModalContent = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 8px;
  text-align: center;
  width: 909px;
  height: 433px;
`;
const SuccessButton = styled.button`
  margin: 0.5rem;
  padding: 0.5rem 1rem;
  border: 1px solid;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  &:hover {
    opacity: 0.8;
  }
`;
const ConfirmButton = styled(SuccessButton)`
  background: white;
  color: #10898f;
  border: 1px solid #10898f;
  background-color: white;
  padding: 8px 35px;
  width: 165px;
  height: 37px;
  border-radius: 6px;
`;
const CancelButton = styled(SuccessButton)`
  border: 1px solid #f44336;
  background-color: white;
  padding: 8px 35px;
  color: #f44336;
`;
const AddFieldModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10; /* Make sure it's above other components */
`;
const AddFieldModalContent = styled.div`
  background: white;
  width: 55%; /* Adjusted width */
  height: 79vh; /* Adjusted height */
  padding: 10px 30px; /* Increased padding */
  border-radius: 10px;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
  position: relative;
  border: 1px solid #eaeaea; /* Add subtle border for better visibility */
`;

const ModalTitle = styled.div`
  font-size: 24px;
  color: #333; /* Darker text */
  margin-bottom: 5px;
  margin-top: 20px;
  font-weight: 400;
`;
const FieldGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 buttons per row */
  gap: 20px; /* Increased gap */
  padding: 20px 0; /* Add padding around the grid */
`;
const FieldButton = styled.button`
  background-color: ${(props) =>
    props.index % 2 === 0 ? "#00a1a7" : "#e33f90"}; /* Alternating colors */
  color: white; /* White text */
  border: none; /* Remove border */
  border-radius: 8px;
  padding: 10px 20px; /* Adjust padding for better alignment */
  font-size: 1rem; /* Slightly larger text */
  text-align: left; /* Align text to the left */
  cursor: pointer;
  display: flex; /* Enable flex for side-by-side layout */
  align-items: center; /* Center vertically */
  gap: 10px; /* Space between icon and text */
  justify-content: flex-start; /* Ensure the content is aligned to the left */
`;
const FieldIcon = styled.div`
  color: white; /* Match the text color */
`;
const StyledInput = styled.input`
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ccc;
  width: 85%; /* Adjust width to match other inputs */
  font-size: small;
  outline: none;
  display: block;
  margin-bottom: 8px; /* Add spacing below input */
`;

const StyledFileInput = styled.input`
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ccc;
  width: 85%;
  font-size: small;
  outline: none;
`;

const MenuIconImg = styled.img`
  width: 1rem;
  height: 1rem;
  cursor: pointer;
  opacity: 0.6;
  &:hover {
    opacity: 1;
  }
`;

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 85%;
  margin: 0 1.5rem;
  position: relative;

  &:hover .hover-icons {
    opacity: 1;
    visibility: visible;
  }
`;

const LabelWithIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.5rem;
`;

const HoverIcons = styled.div`
  display: flex;
  gap: 0.5rem;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease;
`;

const DragIconImg = styled.img`
  width: 1rem;
  height: 1rem;
  margin-left: -2rem;
  cursor: grab;
  opacity: 0.6;
  &:hover {
    opacity: 1;
  }
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
`;

const SectionTitle = styled.div`
  font-size: 1rem;
  font-weight: bold;
  margin: 0.6rem 0;
  color: #333;
  text-align: left;
  position: relative;
`;

const PlusIcon = styled(FontAwesomeIcon)`
  font-size: 1.2rem;
  cursor: pointer;
  color: #10898f;
`;

const Form = styled.form`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem 0.5rem;
  width: 100%;
  margin-top: 1rem;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  @media (min-width: 1300px) {
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
  }
`;

const InputIconImg = styled.img`
  width: 1.2rem;
  height: 1.2rem;
  margin-right: 0.5rem;
`;

const InputLabel = styled.label`
  font-size: 0.9rem;
  font-weight: 500;
  color: #555;
`;

const FormInput = styled.input`
  padding: 0.4rem;
  border: 1px solid #ccc;
  font-size: 1rem;
  width: 100%;
  outline: none;

  &:focus {
    border-color: #10898f;
    box-shadow: 0 0 5px rgba(16, 137, 143, 0.5);
  }
`;

const TitleWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const SectionWrapper = styled.div`
  margin-bottom: 1.3rem;
  // border-bottom: 1px solid rgba(227, 227, 227, 1);
`;

const UserIconStyled = styled.img`
  width: 35px;
  height: 35px;
`;
const GlobalStyle = createGlobalStyle`
.flag-dropdown {
    background-color: white !important;
  }
`;
const CustomLabel = styled.div`
  font-size: x-large;
  font-weight: 400;
  text-align: center;
`;
const TitleDiv = styled.div`
  font-size: smaller;
  margin: 8px 0px;
  width: 100%;
`;
const TitleInput = styled.input`
  width: 97%;
  height: 40px;
  padding-left: 10px;
  margin: 8px 0px;
  outline: none;
  border: 1px solid lightgrey;
  border-radius: 6px;
`;
const DescriptionInput = styled.input`
  width: 97%;
  margin: 8px 0px;
  padding-left: 10px;
  border-radius: 6px;
  height: 40px;
  outline: none;
  border: 1px solid lightgrey;
`;
const RadioOptions = styled.input`
  width: 87%;
  margin: 4px 0px;
  padding-left: 10px;
  border-radius: 6px;
  height: 40px;
  outline: none;
  border: 1px solid lightgrey;
`;
const DescriptionDiv = styled.div`
  font-size: smaller;
  margin: 8px 0px;
  width: 100%;
`;
const WarningTxt = styled.div`
  color: #c72c88;
  font-size: small;
  margin: 8px 0px;
`;
const ClosePopup = styled.img`
  height: 12px;
  background: lightgrey;
  padding: 6px;
  border-radius: 32px;
  background: #f3f2f2;
  cursor: pointer;
`;

const Mydiv = styled.div`
  background-color: white;
  margin-top: 45px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const Warningicon = styled.img`
  width: 81.99px;
  height: 77.52px;
`;

const Warningheading = styled.h1`
  width: 180px;
  height: 48px;
  font-family: "Roboto";
  font-weight: 700;
  font-size: 32px;
  line-height: 48px;
  color: #ff1414;
  position: relative;
  top: 10px;
`;

const Unsavedchanges = styled.h2`
  width: 545px;
  height: 29px;
  font-family: 700;
  font-size: 16px;
  line-height: 24px;
  position: relative;
  top: -20px;
`;

const Mypara = styled.p`
  width: 760px;
  height: 21px;
  font-family: "Roboto";
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
  position: relative;
  bottom: 49px;
`;
const Anotherdiv = styled.div`
  background-color: white;
  margin-top: -38px;
`;

const Congratsdiv = styled.div`
  background-color: white;
  margin-top: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Congratsimg = styled.img`
  width: 81.99px;
  height: 77.52px;
`;

const Congratsheading = styled.h2`
  width: 180px;
  height: 48px;
  font-family: "Roboto";
  font-weight: 700;
  font-size: 32px;
  line-height: 48px;
  color: #10898f;
`;

const Addednew = styled.h5`
  width: 545px;
  height: 29px;
  font-family: "Roboto";
  font-weight: 700;
  font-size: 16px;
  line-height: 24px;
  position: relative;
  top: -55px;
`;

const Clientpara = styled.p`
  width: 760px;
  height: 21px;
  font-family: "Roboto";
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
  position: relative;
  top: -100px;
`;

const NewbuttonDiv = styled.div`
  background-color: white;
  margin-top: -80px;
`;

const NewClient = ({ setShowForm }) => {
  const [fields, setFields] = useState([
    {
      id: 1,
      type: "text",
      name: "clientName",
      text: "Client Name",
      source: icon2,
    },
    {
      id: 2,
      type: "select",
      name: "status",
      text: "Status",
      source: icon3,
      options: [
        { value: "New", label: "New" },
        { value: "In Progress", label: "In Progress" },
        { value: "Contacted", label: "Contacted" },
        { value: "Proposed", label: "Proposed" },
        { value: "Negotiated", label: "Negotiated" },
        { value: "Deal", label: "Deal" },
        { value: "Closed", label: "Closed" },
      ],
    },
    { id: 3, type: "text", name: "email", text: "Email", source: icon2 },
    {
      id: 4,
      type: "select",
      name: "label",
      text: "Label",
      source: icon3,
      options: [
        { value: "Hot", label: "Hot" },
        { value: "Warm", label: "Warm" },
        { value: "Cold", label: "Cold" },
      ],
    },
    {
      id: 5,
      type: "select",
      name: "companyName",
      text: "Industry",
      source: icon5,
      options: [
        { value: "Option1", label: "Option1" },
        { value: "Option 2", label: "Option 2" },
        { value: "Option 3", label: "Option 3" },
      ],
    },
    {
      id: 6,
      type: "select",
      name: "size",
      text: "Size",
      source: icon5,
      options: [
        { value: "Option1", label: "Option1" },
        { value: "Option 2", label: "Option 2" },
        { value: "Option 3", label: "Option 3" },
      ],
    },
    {
      id: 7,
      type: "phone",
      name: "phoneNo",
      text: "Phone Number",
      source: icon6,
    },
  ]);

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); // To show/hide modal
  const [isFormChanged, setIsFormChanged] = useState(false); // Tracks unsaved changes
  const [isAddFieldPopupOpen, setIsAddFieldPopupOpen] = useState(false);
  const [selectedFields, setSelectedFields] = useState([]);
  const [projectFields, setProjectFields] = useState([]);
  const [activeSection, setActiveSection] = useState("");
  const [clientDetails, setClientDetails] = useState([]);
  const [projectDetails, setProjectDetails] = useState([]);
  const [options, setOptions] = useState([
    "Option 1",
    "Option 2",
    "New Option",
  ]);
  const [radioOptions, setRadioOptions] = useState([
    "Option 1",
    "Option 2",
    "New Option",
  ]);
  const [checkListOptions, setcheckListOptions] = useState([
    "Option 1",
    "Option 2",
    "New Option",
  ]);
  const [isCustomizationPopupOpen, setIsCustomizationPopupOpen] =
    useState(false);
  const [customField, setCustomField] = useState(null); // Tracks the field being customized

  const fieldOptions = [
    { label: "Text Box", id: "textbox", type: "textbox", icon: textBox },
    { label: "Text Area", id: "textarea", type: "textarea", icon: textArea },
    {
      label: "Description Box",
      id: "description",
      type: "description",
      icon: descriptionBox,
    },
    { label: "Menu Bar", id: "menubar", type: "menubar", icon: menuBar },
    {
      label: "Radio Button",
      id: "radiobutton",
      type: "radiobutton",
      icon: radioButton,
      options: [
        { value: "Option1", label: "Option1" },
        { value: "Option 2", label: "Option 2" },
        { value: "Option 3", label: "Option 3" },
      ],
    },
    { label: "Checklist", id: "checklist", type: "checklist", icon: checklist },
    { label: "Full Name", id: "fullname", type: "fullname", icon: fullName },
    { label: "Email", id: "email", type: "email", icon: email },
    { label: "Phone", id: "phone", type: "phone", icon: phone },
    { label: "Address", id: "address", type: "address", icon: address },
    { label: "Time", id: "time", type: "time", icon: time },
    { label: "Date", id: "date", type: "date", icon: date },
    { label: "Files", id: "files", type: "files", icon: files },
    { label: "Image", id: "image", type: "image", icon: image },
    {
      label: "Link Resource",
      id: "linkresource",
      type: "linkresource",
      icon: linkResource,
    },
    {
      label: "Social Links",
      id: "sociallinks",
      type: "sociallinks",
      icon: socialLinks,
    },
    { label: "Range", id: "range", type: "range", icon: range },
    { label: "Signature", id: "signature", type: "signature", icon: signature },
  ];
  const handleFieldSelect = (fieldId) => {
    const selectedField = fieldOptions.find((field) => field.id === fieldId);
    setCustomField(selectedField);
    setIsCustomizationPopupOpen(true);
  };

  const handleClientDetailsPlusClick = () => {
    setActiveSection("client");
    setIsAddFieldPopupOpen(true);
  };

  const handleProjectDetailsPlusClick = () => {
    setActiveSection("project");
    setIsAddFieldPopupOpen(true); // Open popup for Project Details
  };
  const [formData, setFormData] = useState({
    clientName: "",
    status: "",
    email: "",
    label: "",
    companyName: "",
    size: "",
    phoneNo: "",
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [focus, setFocus] = useState(null);

  const handleChange = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setIsFormChanged(true);
  };
  const handleSave = () => {
    // setIsFormChanged(false);
    setIsModalOpen(false);
    console.log("Form saved:", formData);
  };
  const handleDiscard = () => {
    setIsFormChanged(false);
    setIsModalOpen(false);
    setShowForm(false);
  };
  const isFormValid = () => {
    return true;
  };
  function getCookie(name) {
    const match = document.cookie.match(
      new RegExp("(^| )" + name + "=([^;]+)")
    );
    if (match) {
      return match[2]; // Extract the value after the `=` sign
    }
    return null;
  }

  const handleSubmit = async () => {
    const token = getCookie("jwt");
    if (!token) {
      toast.error("User is not authenticated. Please login.");
      return;
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!formData.clientName || !formData.email || !formData.phoneNo) {
      toast.error("Kindly fill all the fields to proceed");
      return;
    }

    if (!emailPattern.test(formData.email)) {
      toast.error("Enter a valid email address (e.g., user@example.com).");
      return;
    }

    if (isFormValid()) {
      try {
        const response = await axios.post(
          "https://dev-backend.centrixhub.ai/api/clients",
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            withCredentials: true,
          }
        );
        setIsSuccessModalOpen(true);
        setFormData({
          name: "",
          email: "",
          phone: "",
          // reset other fields as needed
        });
      } catch (error) {
        // Error: Handle any errors from the API request
        console.error(
          "Error creating client:",
          error.response ? error.response.data : error
        );
        toast.error(`Error creating client. Please try again later.`);
      }
    } else {
      toast.error("Please fill all fields correctly.");
    }
  };
  const handleAddFieldToForm = () => {
    setFields([...fields, customField]);
    setIsCustomizationPopupOpen(false);
  };

  const closeSuccessModal = () => {
    setIsSuccessModalOpen(false);
    setShowForm(false);
  };
  const handleCloseButtonClick = () => {
    if (isFormChanged) {
      setIsModalOpen(true);
    } else {
      setShowForm(false);
    }
  };
  function handleFocus(id) {
    setFocus(id);
  }
  const handleOptionFilter = (index) => {
    if (customField.type === "radiobutton") {
      setRadioOptions(radioOptions.filter((_, i) => i !== index));
    } else if (customField.type === "menubar") {
      setOptions(options.filter((_, i) => i !== index));
    } else if (customField.type === "checklist") {
      setcheckListOptions(checkListOptions.filter((_, i) => i !== index));
    }
  };

  const handleAddOptions = () => {
    if (customField.type === "radiobutton") {
      setRadioOptions([...radioOptions, `New Option`]);
    } else if (customField.type === "menubar") {
      setOptions([...options, `New Option`]);
    } else if (customField.type === "checklist") {
      setcheckListOptions([...checkListOptions, `New Option`]);
    }
  };

  return (
    <>
      <ToastContainer />
      <FormContainer>
        <CloseButtonWrapper>
          <CloseButton
            onClick={handleCloseButtonClick}
            style={{ cursor: "pointer" }}
          >
            x
          </CloseButton>
        </CloseButtonWrapper>
        <Header>
          <FormTitle>
            <img
              src={icon1}
              alt=""
              style={{ width: 26 + "px", height: 26 + "px" }}
            />
            <span
              style={{
                paddingTop: 2 + "px",
                paddingLeft: 10 + "px",
                fontSize: "larger",
              }}
            >
              New Client
            </span>
          </FormTitle>
          <ClienComp primary onClick={handleSubmit}>
            Save
          </ClienComp>
        </Header>

        <Header
          style={{
            marginTop: 16 + "px",
            paddingBottom: 6 + "px",
            borderBottom: 1 + "px solid lightgrey",
          }}
        >
          <FormTitle>
            <span>CLIENT DETAILS</span>
          </FormTitle>
          <FontAwesomeIcon
            icon={faPlus}
            onClick={handleClientDetailsPlusClick}
            style={{
              color: "#10898F",
              marginRight: "8px",
              cursor: "pointer",
            }}
          />
        </Header>

        <DragDropContext
          onDragEnd={(result) => {
            if (!result.destination) return;

            const reorderedFields = Array.from(fields);
            const [movedField] = reorderedFields.splice(result.source.index, 1);
            reorderedFields.splice(result.destination.index, 0, movedField);
            setFields(reorderedFields);
          }}
        >
          <span style={{ marginBottom: 18 + "px" }}></span>
          <Droppable droppableId="droppable-fields" direction="vertical">
            {(provided) => (
              <FieldsContainer
                ref={provided.innerRef}
                {...provided.droppableProps}
                style={{ listStyleType: "none", padding: 0 }}
              >
                {fields.map((field, index) => (
                  <Draggable
                    key={field.id}
                    draggableId={field.id.toString()}
                    index={index}
                  >
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        style={{
                          ...provided.draggableProps.style,
                          marginBottom: "8px",
                        }}
                      >
                        <DraggableField>
                          <div style={{ marginBottom: 8 + "px" }}>
                            {field.id !== 2 && (
                              <>
                                <Icons src={field.source} />
                                <span style={{ fontSize: "small" }}>
                                  {field.text}
                                </span>
                              </>
                            )}

                            {field.id === 2 && (
                              <>
                                <BarIcon
                                  icon={faBars}
                                  style={{
                                    color: isDropdownOpen ? "#C72C88" : "",
                                  }}
                                />
                                <span style={{ fontSize: "small" }}>
                                  {field.text}
                                </span>
                              </>
                            )}
                          </div>

                          {field.id === 2 ? (
                            <CustomDropdown
                              setIsDropdownOpen={setIsDropdownOpen}
                              isDropdownOpen={isDropdownOpen}
                              options={field.options}
                              placeholder={`Select ${field.text}`}
                              field={field.id}
                              onClick={() => {
                                handleFocus(field.id);
                              }}
                              onSelect={(value) =>
                                handleChange("status", value)
                              }
                            />
                          ) : field.id !== 2 && field.type === "select" ? (
                            <select
                              name={field.name}
                              value={formData[field.name]}
                              onChange={(e) =>
                                handleChange(field.name, e.target.value)
                              }
                              onClick={() => {
                                handleFocus(field.id);
                              }}
                              required
                              style={{
                                padding: "8px 8px",
                                borderRadius: "4px",
                                border: `1px solid ${
                                  field.id === focus ? "#10898F" : "#ccc"
                                }`,
                                width: "89%",
                                fontSize: "small",
                                outline: "none",
                              }}
                            >
                              <option value="" disabled>
                                Select {field.text}
                              </option>
                              {field.options.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </select>
                          ) : field.type === "phone" ? (
                            <div
                              style={{
                                border: `1px solid ${
                                  field.id === focus ? "#10898F" : "#ccc"
                                }`,
                                width: 88.99 + "%",
                                borderRadius: 4 + "px",
                              }}
                            >
                              <GlobalStyle />
                              <PhoneInput
                                country={"pk"}
                                value={formData[field.name]}
                                onChange={(phone) =>
                                  handleChange(field.name, phone)
                                }
                                onClick={() => {
                                  handleFocus(field.id);
                                }}
                                placeholder="+92 XXXXX XXXXX"
                                inputStyle={{
                                  padding: "0px 45px",
                                  width: "100%",
                                  border: "none",
                                  fontSize: "small",
                                  outline: "none",
                                }}
                              />
                            </div>
                          ) : (
                            <input
                              type={field.type}
                              name={field.name}
                              value={formData[field.name]}
                              onChange={(e) =>
                                handleChange(field.name, e.target.value)
                              }
                              onClick={() => {
                                handleFocus(field.id);
                              }}
                              placeholder={field.placeholder}
                              required
                              style={{
                                padding: "8px 8px",
                                borderRadius: "4px",
                                border: `1px solid ${
                                  field.id === focus ? "#10898F" : "#ccc"
                                }`,
                                width: "85%",
                                fontSize: "small",
                                outline: "none",
                              }}
                            />
                          )}

                          <EllipsisIcon
                            icon={faEllipsisH}
                            className="ellipsis-icon"
                            onClick={() => console.log("Hello")}
                          />
                          <ArrowUpDown
                            icon={faArrowDownUpAcrossLine}
                            className="arrow-icon"
                          />
                        </DraggableField>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}{" "}
              </FieldsContainer>
            )}
          </Droppable>
        </DragDropContext>
        {isModalOpen && (
          <ModalOverlay>
            <ModalContent>
              <Icondiv>
                <Crossimage
                  src={Crossicon}
                  alt="google"
                  onClick={() => setIsModalOpen(false)}
                ></Crossimage>
              </Icondiv>

              <Mydiv>
                <Warningicon src={WarningIcon} alt="google"></Warningicon>

                <Warningheading>Warning</Warningheading>
                <Unsavedchanges>Unsaved Changes!</Unsavedchanges>
                <Mypara>
                  You have unsaved changes on this page. If you leave or refresh
                  now, all data will be lost.
                </Mypara>
              </Mydiv>

              <Anotherdiv>
                <DiscardButton onClick={handleDiscard}>Discard</DiscardButton>
                <SaveButton onClick={handleSave}>Save</SaveButton>
              </Anotherdiv>
            </ModalContent>
          </ModalOverlay>
        )}
        {isSuccessModalOpen && (
          <SuccessModalOverlay>
            <SuccessModalContent>
              <Icondiv>
                <Crossimage
                  src={Crossicon}
                  alt="google"
                  onClick={() => setIsModalOpen(false)}
                ></Crossimage>
              </Icondiv>
              <Congratsdiv>
                <Congratsimg src={Congratsicon} alt="google"></Congratsimg>

                <Congratsheading>CONGRATS</Congratsheading>
                <Addednew>New Client is added</Addednew>
                <Clientpara>
                  The client's details have been sucessfully saved!
                </Clientpara>
              </Congratsdiv>
              <NewbuttonDiv>
                <ConfirmButton onClick={closeSuccessModal}>Ok</ConfirmButton>
              </NewbuttonDiv>
            </SuccessModalContent>
          </SuccessModalOverlay>
        )}
        {isAddFieldPopupOpen && (
          <AddFieldModalOverlay>
            <AddFieldModalContent>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div></div>
                <ModalTitle>SELECT TO ADD FIELDS</ModalTitle>
                <img
                  src={closeIcon}
                  onClick={() => {
                    setIsAddFieldPopupOpen(false);
                  }}
                  alt="close Icon"
                  style={{
                    height: 12 + "px",
                    background: "lightgrey",
                    padding: 6 + "px",
                    borderRadius: 32 + "px",
                    background: "#f3f2f2",
                    cursor: "pointer",
                  }}
                />
              </div>

              <FieldGrid>
                {fieldOptions.map((field, index) => (
                  <FieldButton
                    key={field.id}
                    index={index}
                    onClick={() => {
                      handleFieldSelect(field.id);
                      setIsAddFieldPopupOpen(false);
                    }}
                  >
                    <FieldIcon>
                      <img
                        src={field.icon}
                        alt="field Icons"
                        style={{ height: 23 + "px" }}
                      />

                      {/* <FontAwesomeIcon icon={faBars} /> */}
                    </FieldIcon>
                    {field.label}
                  </FieldButton>
                ))}
              </FieldGrid>
            </AddFieldModalContent>
          </AddFieldModalOverlay>
        )}
        {isCustomizationPopupOpen && customField && (
          <CustomizationModalOverlay>
            <CustomizationModalContent>
              {/* Customization for Text Field */}
              {customField.type === "textbox" && (
                <>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div></div>
                    <CustomLabel>TEXT BOX</CustomLabel>
                    <ClosePopup
                      src={closeIcon}
                      onClick={() => setIsCustomizationPopupOpen(false)}
                      alt="close Icon"
                    />
                  </div>
                  <div>
                    <TitleDiv>
                      {" "}
                      <img
                        src={pencilIcon}
                        alt=""
                        style={{ marginRight: 10 + "px" }}
                      />
                      Title
                    </TitleDiv>
                    <TitleInput type="text" placeholder="Add Name" />
                  </div>
                  <div>
                    <DescriptionDiv>
                      <img
                        src={descriptionImg}
                        style={{ marginRight: 16 + "px" }}
                        alt=""
                      />{" "}
                      Description
                    </DescriptionDiv>
                    <DescriptionInput type="text" />
                  </div>
                  <WarningTxt>
                    *User can add max 25 characters in this field
                  </WarningTxt>
                </>
              )}
              {/* Customization for Text Area */}
              {customField.type === "textarea" && (
                <>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div></div>
                    <CustomLabel>TEXT AREA</CustomLabel>
                    <ClosePopup
                      src={closeIcon}
                      onClick={() => setIsCustomizationPopupOpen(false)}
                      alt="close Icon"
                    />
                  </div>
                  <div>
                    <TitleDiv>
                      {" "}
                      <img
                        src={pencilIcon}
                        alt=""
                        style={{ marginRight: 10 + "px" }}
                      />
                      Title
                    </TitleDiv>
                    <TitleInput type="text" placeholder="Add Name" />
                  </div>
                  <div>
                    <DescriptionDiv>
                      <img
                        src={descriptionImg}
                        style={{ marginRight: 16 + "px" }}
                        alt=""
                      />{" "}
                      Description
                    </DescriptionDiv>
                    <DescriptionInput type="text" />
                  </div>
                  <WarningTxt>
                    *User can add max 50 characters in this field
                  </WarningTxt>
                </>
              )}
              {/* Customization for Description Box */}
              {customField.type === "description" && (
                <>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div></div>
                    <CustomLabel>DESCRIPTION BOX</CustomLabel>
                    <ClosePopup
                      src={closeIcon}
                      onClick={() => setIsCustomizationPopupOpen(false)}
                      alt="close Icon"
                    />
                  </div>
                  <div>
                    <TitleDiv>
                      {" "}
                      <img
                        src={pencilIcon}
                        alt=""
                        style={{ marginRight: 10 + "px" }}
                      />
                      Title
                    </TitleDiv>
                    <TitleInput type="text" placeholder="Add Name" />
                  </div>
                  <div>
                    <DescriptionDiv>
                      <img
                        src={descriptionImg}
                        style={{ marginRight: 16 + "px" }}
                        alt=""
                      />{" "}
                      Description
                    </DescriptionDiv>
                    <DescriptionInput type="text" />
                  </div>
                  <WarningTxt>
                    *User can add max 200 characters in this field
                  </WarningTxt>
                </>
              )}

              {/* Customization for Radio Button */}
              {customField.type === "radiobutton" && (
                <>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div></div>
                    <CustomLabel>RADIO BUTTON</CustomLabel>
                    <ClosePopup
                      src={closeIcon}
                      onClick={() => setIsCustomizationPopupOpen(false)}
                      alt="close Icon"
                    />
                  </div>
                  <div>
                    <TitleDiv>
                      {" "}
                      <img
                        src={pencilIcon}
                        alt=""
                        style={{ marginRight: 10 + "px" }}
                      />
                      Title
                    </TitleDiv>
                    <TitleInput type="text" placeholder="Add Name" />
                  </div>
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <DescriptionDiv>
                        <img
                          src={icon5}
                          style={{ marginRight: 16 + "px" }}
                          alt=""
                        />{" "}
                        Manage Options
                      </DescriptionDiv>
                      <img
                        src={addPlus}
                        alt=""
                        height={13}
                        onClick={handleAddOptions}
                      />
                    </div>
                    {radioOptions?.map((v, i) => {
                      return (
                        <div
                          key={i}
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <RadioOptions type="text" readOnly value={v} />
                          <img
                            src={optionIcon}
                            onClick={() => handleOptionFilter(i)}
                            alt=""
                            style={{
                              marginRight: -4 + "px",
                              cursor: "pointer",
                            }}
                            height={17}
                          />
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
              {/* Customization for Menu BAR */}
              {customField.type === "menubar" && (
                <>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div></div>
                    <CustomLabel>MENU BAR</CustomLabel>
                    <ClosePopup
                      src={closeIcon}
                      onClick={() => setIsCustomizationPopupOpen(false)}
                      alt="close Icon"
                    />
                  </div>
                  <div>
                    <TitleDiv>
                      {" "}
                      <img
                        src={pencilIcon}
                        alt=""
                        style={{ marginRight: 10 + "px" }}
                      />
                      Title
                    </TitleDiv>
                    <TitleInput type="text" placeholder="Add Name" />
                  </div>
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <DescriptionDiv>
                        <img
                          src={icon5}
                          style={{ marginRight: 10 + "px" }}
                          alt=""
                        />{" "}
                        Manage Options
                      </DescriptionDiv>
                      <img
                        src={addPlus}
                        alt=""
                        height={13}
                        onClick={handleAddOptions}
                      />
                    </div>
                    {options?.map((v, i) => {
                      return (
                        <div
                          key={i}
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <RadioOptions type="text" readOnly value={v} />
                          <img
                            src={optionIcon}
                            onClick={() => handleOptionFilter(i)}
                            alt=""
                            style={{
                              marginRight: -4 + "px",
                              cursor: "pointer",
                            }}
                            height={17}
                          />
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
              {/* Customization for Check List */}
              {customField.type === "checklist" && (
                <>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <div></div>
                    <CustomLabel>CHECKLIST</CustomLabel>
                    <img
                      src={closeIcon}
                      onClick={() => setIsCustomizationPopupOpen(false)}
                      alt="close Icon"
                      style={{
                        height: 12 + "px",
                        background: "lightgrey",
                        padding: 6 + "px",
                        borderRadius: 32 + "px",
                        background: "#f3f2f2",
                        cursor: "pointer",
                      }}
                    />
                  </div>
                  <div>
                    <TitleDiv>
                      {" "}
                      <img
                        src={pencilIcon}
                        alt=""
                        style={{ marginRight: 10 + "px" }}
                      />
                      Title
                    </TitleDiv>
                    <TitleInput type="text" placeholder="Add Name" />
                  </div>
                  <div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <DescriptionDiv>
                        <img
                          src={checkListIcon}
                          style={{ marginRight: 16 + "px" }}
                          alt=""
                        />{" "}
                        Manage Options
                      </DescriptionDiv>
                      <img
                        src={addPlus}
                        alt=""
                        height={13}
                        onClick={handleAddOptions}
                      />
                    </div>
                    {checkListOptions?.map((v, i) => {
                      return (
                        <div
                          key={i}
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <RadioOptions type="text" readOnly value={v} />
                          <img
                            src={optionIcon}
                            onClick={() => handleOptionFilter(i)}
                            alt=""
                            style={{
                              marginRight: -4 + "px",
                              cursor: "pointer",
                            }}
                            height={17}
                          />
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {/* Add More Customizations if Needed */}
              {/* Example: Add a `number` field type or other types */}

              <div style={{ display: "flex", justifyContent: "space-around" }}>
                <FieldBtn onClick={() => setIsCustomizationPopupOpen(false)}>
                  Cancel
                </FieldBtn>
                <FieldBtn primary onClick={handleAddFieldToForm}>
                  Save
                </FieldBtn>
              </div>
            </CustomizationModalContent>
          </CustomizationModalOverlay>
        )}

        <SectionWrapper>
          <Header
            style={{
              marginTop: 18 + "px",
              borderBottom: 1 + "px solid lightgrey",
              paddingBottom: 10 + "px",
            }}
          >
            <FormTitle>
              <span>Proposals Details</span>
            </FormTitle>
            <FontAwesomeIcon
              icon={faPlus}
              onClick={handleProjectDetailsPlusClick}
              style={{
                color: "#10898F",
                marginRight: "8px",
                cursor: "pointer", // Add pointer style
              }}
            />
          </Header>
          <DragDropContext
            onDragEnd={(result) => {
              if (!result.destination) return;

              const reorderedFields = Array.from(fields);
              const [movedField] = reorderedFields.splice(
                result.source.index,
                1
              );
              reorderedFields.splice(result.destination.index, 0, movedField);
              setFields(reorderedFields);
            }}
          >
            <Droppable droppableId="projectDetails" direction="vertical">
              {(provided) => (
                <FieldsContainer
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "16px", // space between fields
                  }}
                >
                  {projectFields.map((field, index) => (
                    <Draggable
                      key={field.id}
                      draggableId={field.id.toString()} // Ensure `field.id` is unique
                      index={index}
                    >
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={{
                            ...provided.draggableProps.style,
                            // If only 1 field, it should take 50% of the row width. Otherwise, 50% for each.
                            width:
                              fields.length === 1
                                ? "calc(25% - 8px)"
                                : "calc(50% - 8px)",
                            marginBottom: "8px", // Space between rows
                          }}
                        >
                          <DraggableField>
                            <div style={{ marginBottom: "8px" }}>
                              {field.id !== 2 && (
                                <>
                                  <Icons src={field.source} />
                                  <span style={{ fontSize: "small" }}>
                                    {field.text}
                                  </span>
                                </>
                              )}

                              {/* {field.id === 2 && (
                                <>
                                  <BarIcon
                                    icon={faBars}
                                    style={{
                                      color: isDropdownOpen ? "#C72C88" : "",
                                    }}
                                  />
                                  <span style={{ fontSize: "small" }}>
                                    {field.text}
                                  </span>
                                </>
                              )} */}
                            </div>

                            {field.id === 2 ? (
                              <>
                                <BarIcon
                                  icon={faBars}
                                  style={{
                                    color: isDropdownOpen ? "#C72C88" : "",
                                  }}
                                />
                                <span style={{ fontSize: "small" }}>
                                  {field.text}
                                </span>

                                <CustomDropdown
                                  setIsDropdownOpen={setIsDropdownOpen}
                                  isDropdownOpen={isDropdownOpen}
                                  options={field.options}
                                  placeholder={`Select ${field.text}`}
                                  onSelect={(value) =>
                                    handleChange("status", value)
                                  }
                                />
                              </>
                            ) : field.id !== 2 && field.type === "select" ? (
                              <select
                                name={field.name}
                                value={formData[field.name]}
                                onChange={(e) =>
                                  handleChange(field.name, e.target.value)
                                }
                                required
                                style={{
                                  padding: "8px 8px",
                                  borderRadius: "4px",
                                  border: "1px solid #ccc",
                                  width: "89%",
                                  fontSize: "small",
                                  outline: "none",
                                }}
                              >
                                <option value="" disabled selected>
                                  Select {field.text}
                                </option>
                                {field.options.map((option) => (
                                  <option
                                    key={option.value}
                                    value={option.value}
                                  >
                                    {option.label}
                                  </option>
                                ))}
                              </select>
                            ) : field.type === "phone" ? (
                              <PhoneInput
                                country={"pk"}
                                value={formData[field.name]}
                                onChange={(phone) =>
                                  handleChange(field.name, phone)
                                }
                                placeholder="+92 XXXXX XXXXX"
                                inputStyle={{
                                  padding: "0px 45px",
                                  borderRadius: "4px",
                                  border: "1px solid #ccc",
                                  width: "90%",
                                  fontSize: "small",
                                  outline: "none",
                                }}
                              />
                            ) : (
                              <input
                                type={field.type}
                                name={field.name}
                                value={formData[field.name]}
                                onChange={(e) =>
                                  handleChange(field.name, e.target.value)
                                }
                                placeholder={field.placeholder}
                                required
                                style={{
                                  padding: "8px 8px",
                                  borderRadius: "4px",
                                  border: "1px solid #ccc",
                                  width: "85%",
                                  fontSize: "small",
                                  outline: "none",
                                }}
                              />
                            )}

                            <EllipsisIcon
                              icon={faEllipsisH}
                              className="ellipsis-icon"
                              onClick={console.log("Hello")}
                            />
                            <ArrowUpDown
                              icon={faArrowDownUpAcrossLine}
                              className="arrow-icon"
                            />
                          </DraggableField>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </FieldsContainer>
              )}
            </Droppable>
          </DragDropContext>
        </SectionWrapper>
      </FormContainer>
    </>
  );
};

export default NewClient;
