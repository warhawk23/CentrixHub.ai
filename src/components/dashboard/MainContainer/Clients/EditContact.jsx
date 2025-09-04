import React, { useState, useEffect, useRef } from "react";
import styled, { createGlobalStyle } from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import axios from "axios";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { CustomizationModalOverlay, CustomizationModalContent } from "./Modal";
import { v4 as uuidv4 } from "uuid"; // Install using `npm install uuid`
import {
  faArrowDownUpAcrossLine,
  faBars,
  faEllipsisH,
  faPlus,
} from "@fortawesome/free-solid-svg-icons";
import "./ModalStyles.css";
import CustomDropdown from "./CustomDropdown";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { toast, ToastContainer } from "react-toastify";
import EllipsisPopup from "./EllipsisPopup";
import TextBoxPopup from "./TextBoxPopup";
import TextAreaPopup from "./TextAreaPopup";
import DescriptionPopup from "./DescriptionPopup";
import RadioButtonPopup from "./RadioButtonPopup";
import MenuBarPopup from "./MenuBarPopup";
import CheckListPopup from "./CheckListPopup";
import DatePopup from "./DatePopup";
import {
  FormContainer,
  Header,
  FormTitle,
  FieldsContainer,
  ClienComp,
  Icons,
  BarIcon,
  DraggableField,
  EllipsisIcon,
  ShowEllipsisPopup,
  ArrowUpDown,
  CrossIcon,
  ModalOverlay,
  ModalContent,
  ModalButton,
  SaveButton,
  DiscardButton,
  SuccessModalOverlay,
  SuccessModalContent,
  SuccessButton,
  ConfirmButton,
  CancelButton,
  AddFieldModalOverlay,
  AddFieldModalContent,
  ModalTitle,
  FieldGrid,
  FieldIcon,
  SectionWrapper,
  GlobalStyle,
  CustomLabel,
  TitleDiv,
  TitleInput,
  ClosePopup,
} from "./ClientStyles";
import EmailPopup from "./EmailPopup";
import PhonePopup from "./PhonePopup";
import FilePopup from "./FilePopup";
import ImagePopup from "./ImagePopup";
import SignaturePopup from "./SignaturePopup";
import RangePopup from "./RangePopup";
import LinkPopup from "./LinkPopup";
import FileUpload from "./FileUpload";
import ImageUpload from "./ImageUpload";
import { useSelector } from "react-redux";
import EditMenuBar from "./EditMenuBar";
import EditRadio from "./EditRadio";
import EditChecklist from "./EditChecklist";
import EditLink from "./EditLink";
import LabelDropdown from "./LabelDropdown";
import FullNamePopup from "./FullNamePopup";
import AddressPopup from "./AddressPopup";
import TimePopup from "./TimePopup";
import EditMultiInput from "./EditMultiInput";
import MultiPhoneDropdown from "./MultiPhoneDropdown";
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
  margin: 10px 0px 0px 0px;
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
const EditContact = ({ setEditContact }) => {
  const [fields, setFields] = useState([
    {
      id: 1,
      type: "text",
      name: "clientName",
      text: "Client Name",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredtextbox.svg",
    },
    {
      id: 2,
      type: "select",
      name: "status",
      text: "Status",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+293.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredDescription.svg",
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
    {
      id: 3,
      type: "text",
      name: "email",
      text: "Email",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredtextbox.svg",
    },
    {
      id: 4,
      type: "select",
      name: "label",
      text: "Label",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+293.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredDescription.svg",
      options: [
        { value: "Hot", label: "Hot" },
        { value: "Warm", label: "Warm" },
        { value: "Cold", label: "Cold" },
      ],
    },
    {
      id: 5,
      type: "text",
      name: "companyName",
      text: "Company Name",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredtextbox.svg",
    },
    {
      id: 6,
      type: "phone",
      name: "phoneNo",
      text: "Contact",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+302.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredContact.svg",
    },
    {
      id: 7,
      type: "select",
      name: "industry",
      text: "Industry",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radio.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredRadio.svg",
      options: [
        { value: "Option1", label: "Option1" },
        { value: "Option 2", label: "Option 2" },
        { value: "Option 3", label: "Option 3" },
      ],
    },
    {
      id: 8,
      type: "select",
      name: "size",
      text: "Size",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radio.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredRadio.svg",
      options: [
        { value: "Option1", label: "Option1" },
        { value: "Option 2", label: "Option 2" },
        { value: "Option 3", label: "Option 3" },
      ],
    },
  ]);

  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false); // To show/hide modal
  const [isFormChanged, setIsFormChanged] = useState(false); // Tracks unsaved changes
  const [isAddFieldPopupOpen, setIsAddFieldPopupOpen] = useState(false);
  const [projectFields, setProjectFields] = useState([]);
  const [activeSection, setActiveSection] = useState("");
  const initialmenuOptions = ["Option 1", "Option 2", "New Option"];
  const [options, setOptions] = useState(initialmenuOptions);
  const initialradioOptions = ["Option 1", "Option 2", "New Option"];
  const [radioOptions, setRadioOptions] = useState(initialradioOptions);
  const initialcheckListOptions = ["Option 1", "Option 2", "New Option"];
      const[updatedValue, setUpdatedValue] = useState('')
  const clientId = useSelector((state) => state.client.clientId);

  const [checkListOptions, setcheckListOptions] = useState(
    initialcheckListOptions
  );
  const [isCustomizationPopupOpen, setIsCustomizationPopupOpen] =
    useState(false);
  const [linkOptions, setLinkOptions] = useState([
    "Proposal",
    "Projects",
    "Team",
    "Task",
  ]);
  const [selectedinput, setSelectedInput] = useState("");
  const [customField, setCustomField] = useState(null); // Tracks the field being customized
  const [texttArea, setTexttArea] = useState("");
  const [texttBox, setTexttBox] = useState("");
  const [descriptionnBox, setDescriptionnBox] = useState("");
  const [menuuBar, setMenuuBar] = useState("");
  const [radiooButton, setRadiooButton] = useState("");
  const [checkkList, setCheckkList] = useState("");
  const [emaill, setEmaill] = useState("");
  const [phonee, setPhonee] = useState("");
  const [datee, setDatee] = useState("");
  const [filee, setFilee] = useState("");
  const [imagee, setImagee] = useState("");
  const [signaturee, setSignaturee] = useState("");
  const [rangee, setRangee] = useState("");
  const [linkk, setLinkk] = useState("");
  const [ellipsisPopup, setEllipsisPopup] = useState(null);
  const [hideEllipsis, sethideEllipsis] = useState(false);
  const [inputValue, setInputValue] = useState({});
    const [requireAddress, setRequireAddress] = useState(false);
    const [multiple, setMultiple] = useState(false);
  const [additionalFieldsData, setAdditionalFieldsData] = useState([]);
    const [namee, setNamee] = useState("");
    const [addresss, setAdresss] = useState("");
    const [timee, setTimee] = useState("");
  const [require, setRequire] = useState(false);
  const [requireArea, setRequireArea] = useState(false);
  const [requireDescription, setRequireDescription] = useState(false);
  const [requireMenu, setRequireMenu] = useState(false);
  const [requireRadio, setRequireRadio] = useState(false);
  const [requireChecklist, setRequireChecklist] = useState(false);
  const [requireEmail, setRequireEmail] = useState(false);
  const [requirePhone, setRequirePhone] = useState(false);
  const [requireDate, setRequireDate] = useState(false);
  const [requireFile, setRequireFile] = useState(false);
  const [requireImage, setRequireImage] = useState(false);
  const [requireSignature, setRequireSignature] = useState(false);
  const [charLimit, setCharLimit] = useState("");
  const [requireRange, setRequireRange] = useState(false);
  const [requireName, setRequireName] = useState(false);
  const [requireTime, setRequireTime] = useState(false);
  const [requireLink, setRequireLink] = useState(false);
  const [requireSocial, setRequireSocial] = useState(false);
    const [areaLimit, setAreaLimit] = useState("");
    const [indexValue, setIndexValue] = useState('')
    const [choices, setChoices] = useState(false);
      const [sociall, setSociall] = useState("");
  
  const getMenuOptions = () =>
    options.map((opt) => ({ value: opt, label: opt }));

  const getRadioOptions = () =>
    radioOptions.map((opt) => ({ value: opt, label: opt }));

  const getChecklistOptions = () =>
    checkListOptions.map((opt) => ({ value: opt, label: opt }));
  const getLinkOptions = () =>
    linkOptions.map((opt) => ({ value: opt, label: opt }));
  const fieldOptions = [
    {
      text: "Text Box",
      id: 9,
      name: "textbox",
      value: "",
      type: "text",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/text-box.svg",
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredtextbox.svg",
    },
    {
      text: "Text Area",
      id: 10,
      name: "textarea",
      type: "text",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/text-area.svg",
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/greyTextarea.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredtextaraea.svg",
    },
    {
      text: "Description Box",
      id: 11,
      name: "description",
      type: "text",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/description-box.svg",
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+293.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredDescription.svg",
    },
    {
      text: "Menu Bar",
      id: 12,
      name: "menubar",
      type: "select",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/menu-bar.svg",
      options: getMenuOptions(),
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/menubarPopup.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredmenubar.svg", // Call the function here
    },
    {
      text: "Radio Button",
      id: 13,
      name: "radiobutton",
      type: "select",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radio-button.svg",
      options: getRadioOptions(),
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radio.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredRadio.svg",
    },
    {
      text: "Checklist",
      id: 14,
      name: "checklist",
      type: "select",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/checklist.svg",
      options: getChecklistOptions(),
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/checklist+(2).svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredchecklist.svg",
    },
    {
      text: "Full Name",
      id: 15,
      name: "fullname",
      type: "text",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/full-name.svg",
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredtextbox.svg",
    },
    {
      text: "Email",
      id: 16,
      name: "email",
      type: "text",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/email.svg",
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/emailIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredEmail.svg",
    },
    {
      text: "Phone",
      id: 17,
      name: "phone",
      type: "text",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/phone.svg",
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/phoneIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredPhone.svg",
    },
    { text: "Address", id: 18, name: "address", type: "text", source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/address.svg", icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredtextbox.svg", },
    { text: "Time", id: 19, name: "time", type: "text", source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/time.svg", icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredtextbox.svg", },
    {
      text: "Date",
      id: 20,
      name: "date",
      type: "date",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/date.svg",
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/dateIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredDate.svg",
    },
    {
      text: "Files",
      id: 21,
      name: "files",
      type: "file",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/files.svg",
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/filesIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredFile.svg",
    },
    {
      text: "Image",
      id: 22,
      name: "image",
      type: "image",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Image.svg",
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/imageeIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredImage.svg",

    },
    {
      text: "Link Resource",
      id: 23,
      name: "linkresource",
      type: "select",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/link-resource.svg",
      options: getLinkOptions(),
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/linkIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredLink.svg",
    },
    {
      text: "Social Links",
      id: 24,
      name: "sociallinks",
      type: "text",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/social-links.svg",
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/linkIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredLink.svg",
    },
    {
      text: "Range",
      id: 25,
      name: "range",
      type: "text",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/range.svg",
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/rangeIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredRange.svg",
    },
    {
      text: "Signature",
      id: 26,
      name: "signature",
      type: "signature",
      source: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/signature.svg",
      icon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/signatureeIcon.svg",
      coloredIcon: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredSignature.svg",
    },
  ];
  // fieldOptions.forEach((field) => {
  //   console.log(`Field ID: ${field.id}, Value: ${field.value}`);
  // });
  function getCookie(name) {
    const match = document.cookie.match(
      new RegExp("(^| )" + name + "=([^;]+)")
    );
    if (match) {
      return match[2]; // Extract the value after the `=` sign
    }
    return null;
  }
  useEffect(() => {
    // Fetch client data when component mounts or clientId changes
    const fetchClientData = async () => {
      try {
        const token = getCookie("jwt");
        const response = await axios.get(
          `https://dev-backend.centrixhub.ai/api/clients/${clientId}`, // Use clientId here
          {
            headers: {
              Authorization: `Bearer ${token}`, // Attach JWT token
            },
            withCredentials: true, // Send cookies with request
          }
        );
        if (response.data.status === "success") {
          console.log(response.data);
          setFormData({
            clientName: response.data.result.clientName || "",
            companyName: response.data.result.companyName || "",
            email: response.data.result.email || "",
            phoneNo: response.data.result.phoneNo || "",
            status: response.data.result.status || "",
            label: response.data.result.label || "",
            size: response.data.result.size || "",
            industry: response.data.result.industry || "",
            fieldOptions: response.data.result.fieldOptions
            .filter((field) => field.id >= 9)   // Filter custom fields
            .map((field) => ({
              text: field.text || "",
              id: field.id,
              name: field.name,
              type: field.type,
              source: field.source,
              icon: field.icon,
              coloredIcon: field.coloredIcon,
              uniqueId: field.uniqueId,
              title: field.title,
              limit: field.limit,
              require: field.require,
              multiple: field.multiple,
              choices: field.choices,
              value: field.value || "",
              options: field.options || "", // Get the corresponding value
            })),
            projectDetails: response.data.result.projectDetails
            .filter((field) => field.id >= 9)   // Filter custom fields
            .map((field) => ({
              text: field.text || "",
              id: field.id,
              name: field.name,
              type: field.type,
              source: field.source,
              icon: field.icon,
              coloredIcon: field.coloredIcon,
              uniqueId: field.uniqueId,
              title: field.title,
              limit: field.limit,
              require: field.require,
              multiple: field.multiple,
              choices: field.choices,
              value: field.value || "",
              options: field.options || "", // Get the corresponding value
            })),
          });
          setAdditionalFieldsData(response.data.result.fieldOptions);
          setProjectFields(response.data.result.projectDetails)
        } else {
          toast.error("Failed to fetch client data.");
        }
      } catch (error) {
        console.error("Error fetching client data:", error);
        toast.error("Error fetching client data.");
      }
    };

    if (clientId) {
      fetchClientData();
    }
  }, [clientId]);

  const handleFieldSelect = (id) => {
    let selectedField = fieldOptions.find((field) => field.id === id);
    setCustomField(selectedField);
    setOptions(initialmenuOptions);
    setRadioOptions(initialradioOptions);
    setcheckListOptions(initialcheckListOptions);
    setIsCustomizationPopupOpen(true);
  };

  const handleClientDetailsPlusClick = () => {
    setActiveSection("client");
    setIsAddFieldPopupOpen(true);
  };

  const handleProjectFieldChange = (uniqueId, value) => {
    setProjectFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === uniqueId ? { ...field, value: value } : field
      )
    );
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
    industry: "",
    phoneNo: "",
    
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLabelDropdownOpen, setIsLabelDropdownOpen] = useState(false);
  const [focus, setFocus] = useState(null);
  const dropdownRef = useRef(null);
  const labelDropdownRef = useRef(null);

  const handleStatusDropdownClick = () => {
    setIsDropdownOpen((prev) => !prev);
    setIsLabelDropdownOpen(false); // Ensure label dropdown is closed when status opens
  };

  const handleLabelDropdownClick = () => {
    setIsLabelDropdownOpen((prev) => !prev);
    setIsDropdownOpen(false); // Ensure status dropdown is closed when label opens
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current && !dropdownRef.current.contains(event.target) &&
        labelDropdownRef.current && !labelDropdownRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
        setIsLabelDropdownOpen(false);
      }
    };

    // Add event listener for clicks
    document.addEventListener("mousedown", handleClickOutside);

    // Clean up the event listener on component unmount
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleChange = (name, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    setIsFormChanged(true);
  };
  const handleSave = () => {
    setIsFormChanged(false);
    setIsModalOpen(false);
  };
  const handleDiscard = () => {
    setIsFormChanged(false);
    setIsModalOpen(false);
    setEditContact(false);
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
    if (
      additionalFieldsData
            .filter((field) => field.id >= 9) // Custom fields only
            .some(
              (field) =>
                field.require &&
                !field.value?.trim()
            )
        ) {
          toast.error(
            "Some required fields are empty! Please fill all the required fields."
          );
          return;
        }
    if (
      projectFields
            .filter((field) => field.id >= 9) // Custom fields only
            .some(
              (field) =>
                field.require &&
                !field.value?.trim()
            )
        ) {
          toast.error(
            "Some required fields are empty! Please fill all the required fields."
          );
          return;
        }
    if (isFormValid()) {

      try {
        // Making the POST request to create a new client
        const response = await axios.put(
          `https://dev-backend.centrixhub.ai/api/clients/${clientId}`, // Your API endpoint
          {
            ...formData, // Include all top-level fields
            fieldOptions: additionalFieldsData, // Include nested fields
            projectDetails: projectFields,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`, // Attaching JWT token in the Authorization header
            },
            withCredentials: true, // Ensures that cookies are sent with the request
          }
        );

        // Success: Handle the response
        console.log("Client created successfully:", response.data);
        toast.success("Client created successfully!");
        setIsSuccessModalOpen(true); // Open success modal or perform other actions

        // Optionally, reset form data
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
    if (selectedinput === "textInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (texttBox.trim() === "") {
        toast.error("Title is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = {
        ...customField,
        uniqueId: uuidv4(),
        title: texttBox,
        limit: charLimit,
        require: require,
        value: "",
      }; // Add a unique key
      if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));

      // Close the popup after saving
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setTexttBox("");
      setCharLimit("");
      setRequire(false);
      return;
    }
    if (selectedinput === "areaInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (texttArea.trim() === "") {
        toast.error("Title is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = {
        ...customField,
        uniqueId: uuidv4(),
        title: texttArea,
        limit: areaLimit,
        require: requireArea,
      }; if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));
      // Close the popup after saving
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setTexttArea("");
      setAreaLimit("");
      setRequireArea(false);
      return;
    }
    if (selectedinput === "descriptionInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (descriptionnBox.trim() === "") {
        toast.error("Title is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = {
        ...customField,
        uniqueId: uuidv4(),
        title: descriptionnBox,
        require: requireDescription,
      }; // Add a unique key
      if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));
      // Close the popup after saving
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setDescriptionnBox("");
      setRequireDescription(false);
      return;
    }
    if (selectedinput === "menuInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (menuuBar.trim() === "") {
        toast.error("Title is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = {
        ...customField,
        uniqueId: uuidv4(),
        title: menuuBar,
        option: options,
        require: requireMenu,
        choices: choices,
      }; if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));
      // Close the popup after saving
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setMenuuBar("");
      setRequireMenu(false);
      setChoices(false);
      return;
    }
    if (selectedinput === "radioInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (radiooButton.trim() === "") {
        toast.error("Title is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = {
        ...customField,
        uniqueId: uuidv4(),
        title: radiooButton,
        option: radioOptions,
        require: requireRadio,
        choices: choices,
      }; if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setRadiooButton("");
      setRequireRadio(false);
      setChoices(false);
      return;
    }
    if (selectedinput === "checkListInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (checkkList.trim() === "") {
        toast.error("Title is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = {
        ...customField,
        uniqueId: uuidv4(),
        title: checkkList,
        option: checkListOptions,
        require: requireChecklist,
        choices: choices,
      }; // Add a unique key
      if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setCheckkList("");
      setRequireChecklist(false);
      setChoices(false);
      return;
    }
    if (selectedinput === "emailInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (emaill.trim() === "") {
        toast.error("Email is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = {
        ...customField,
        uniqueId: uuidv4(),
        title: emaill,
        require: requireEmail,
        multiple: multiple,
        
      }; // Add a unique key
      if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setEmaill("");
      setRequireEmail(false);
      setMultiple(false);
      return;
    }
    if (selectedinput === "phoneInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (phonee.trim() === "") {
        toast.error("Phone is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = {
        ...customField,
        uniqueId: uuidv4(),
        title: phonee,
        require: requirePhone,
        multiple: multiple,
      }; // Add a unique key
      if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setPhonee("");
      setRequirePhone(false);
      setMultiple(false);
      return;
    }
    if (selectedinput === "nameInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (namee.trim() === "") {
        toast.error("Name is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = {
        ...customField,
        uniqueId: uuidv4(),
        title: namee,
        require: requireName,

      }; // Add a unique key
      if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setNamee("");
      setRequireName(false);
      return;
    }
    if (selectedinput === "addressInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (addresss.trim() === "") {
        toast.error("Address is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = {
        ...customField,
        uniqueId: uuidv4(),
        title: addresss,
        require: requireAddress,
      }; // Add a unique key
      if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setAdresss("");
      setRequireAddress(false);
      return;
    }
    if (selectedinput === "timeInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (timee.trim() === "") {
        toast.error("Time is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = {
        ...customField,
        uniqueId: uuidv4(),
        title: timee,
        range: requireLink,
        
      }; // Add a unique key
      if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setTimee("");
      setRequireLink(false);
      return;
    }
    if (selectedinput === "dateInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (datee.trim() === "") {
        toast.error("Date is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = { ...customField, uniqueId: uuidv4(), title: datee,
        require: requireDate, }; // Add a unique key
      setFields((prevFields) => [...prevFields, uniqueField]);
      if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));

      // Close the popup after saving
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setDatee("");
      setRequireDate(false);
      return;
    }
    if (selectedinput === "fileInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (filee.trim() === "") {
        toast.error("File is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = { ...customField, uniqueId: uuidv4(), title: filee, require: requireFile,
      }; // Add a unique key
      setFields((prevFields) => [...prevFields, uniqueField]);
      if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));

      // Close the popup after saving
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setFilee("");
      setRequireFile(false);
      return;
    }
    if (selectedinput === "imageInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (imagee.trim() === "") {
        toast.error("Image is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = { ...customField, uniqueId: uuidv4(), title: imagee, require: requireImage,
      }; // Add a unique key
      setFields((prevFields) => [...prevFields, uniqueField]);
      if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));

      // Close the popup after saving
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setImagee("");
      setRequireImage(false);
      return;
    }
    if (selectedinput === "signatureInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (signaturee.trim() === "") {
        toast.error("Signature is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = {
        ...customField,
        uniqueId: uuidv4(),
        title: signaturee,
        require: requireSignature,
      }; // Add a unique key
      setFields((prevFields) => [...prevFields, uniqueField]);
      if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));

      // Close the popup after saving
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setSignaturee("");
      setRequireSignature(false);

      return;
    }
    if (selectedinput === "rangeInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (rangee.trim() === "") {
        toast.error("Range is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = { ...customField, uniqueId: uuidv4(), title: rangee, require: requireRange,
      }; // Add a unique key
      setFields((prevFields) => [...prevFields, uniqueField]);
      if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));

      // Close the popup after saving
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setRangee("");
      setRequireRange(false);
      return;
    }
    if (selectedinput === "linkInput") {
      // Trigger the field addition when the "Save" button is clicked
      if (linkk.trim() === "") {
        toast.error("Link is required!");
        return;
      }

      // Add the custom field to the form fields (update fields state)
      const uniqueField = { ...customField, uniqueId: uuidv4(), title: linkk, range: requireLink,
       }; // Add a unique key
      setFields((prevFields) => [...prevFields, uniqueField]);
      if (activeSection === "client") {
        
        setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
    } else if (activeSection === "project") {
        setProjectFields((prevFields) => [...prevFields, uniqueField]);
    }

    setFormData((prevFormData) => ({
        ...prevFormData,
        fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
    }));

      // Close the popup after saving
      setIsCustomizationPopupOpen(false);
      toast.success("Field added successfully!");
      setSelectedInput("");
      setLinkk("");
      setRequireLink(false);
      return;
    }
    if (selectedinput === "socialInput") {
          // Trigger the field addition when the "Save" button is clicked
          if (sociall.trim() === "") {
            toast.error("Social Link is required!");
            return;
          }
    
          // Add the custom field to the form fields (update fields state)
          const uniqueField = {
            ...customField,
            uniqueId: uuidv4(),
            title: sociall,
            require: requireSocial,
          }; 
          if (activeSection === "client") {
        
            setAdditionalFieldsData((prevData) => [...prevData, uniqueField]);
        } else if (activeSection === "project") {
            setProjectFields((prevFields) => [...prevFields, uniqueField]);
        }
    
        setFormData((prevFormData) => ({
            ...prevFormData,
            fieldOptions: [...(prevFormData.fieldOptions || []), uniqueField],
        }));
    
          // Close the popup after saving
          setIsCustomizationPopupOpen(false);
          toast.success("Field added successfully!");
          setSelectedInput("");
          setSociall("");
          setRequireSocial(false);
          return;
        }
  };

  const closeSuccessModal = () => {
    setIsSuccessModalOpen(false);
    setEditContact(false);
  };
  const handleCloseButtonClick = () => {
    if (isFormChanged) {
      setIsModalOpen(true);
    } else {
      setEditContact(false);
    }
  };
  function handleFocus(uniqueId) {
    setFocus(uniqueId);
    console.log(focus);
  }
  const handleOptionFilter = (index) => {
    if (customField.name === "radiobutton") {
      setRadioOptions(radioOptions.filter((_, i) => i !== index));
    } else if (customField.name === "menubar") {
      setOptions(options.filter((_, i) => i !== index));
    } else if (customField.name === "checklist") {
      setcheckListOptions(checkListOptions.filter((_, i) => i !== index));
    }
    console.log("deletedoptions : ", options);
  };

  const handleAddOptions = () => {
    if (customField.name === "radiobutton") {
      setRadioOptions((prev) => {
        return [...prev, "New Option"];
      });
    } else if (customField.name === "menubar") {
      setOptions((prev) => {
        return [...prev, "New Option"];
      });
    } else if (customField.name === "checklist") {
      setcheckListOptions((prev) => {
        return [...prev, "New Option"];
      });
    }
  };
  const handleTitleChange = (e) => {
    setTexttBox(e.target.value);
    setSelectedInput("textInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };

  const handleTextBoxCount = (e) => {
    setCharLimit(e.target.value);
    setSelectedInput("textInput");
    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, limit: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handleFieldChange = (uniqueId, value) => {
    setAdditionalFieldsData((prevData) =>
      prevData.map((field) =>
        field.uniqueId === uniqueId ? { ...field, value: value } : field
      )
    );
  };
  

  const handleTexttArea = (e) => {
    setTexttArea(e.target.value);
    setSelectedInput("areaInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handleDescriptionnBox = (e) => {
    setDescriptionnBox(e.target.value);
    setSelectedInput("descriptionInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handleEmailBox = (e) => {
    setEmaill(e.target.value);
    setSelectedInput("emailInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handlePhoneBox = (e) => {
    setPhonee(e.target.value);
    setSelectedInput("phoneInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handleNameBox = (e) => {
    setNamee(e.target.value);
    setSelectedInput("nameInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handleAddressBox = (e) => {
    setAdresss(e.target.value);
    setSelectedInput("addressInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handleTimeBox = (e) => {
    setTimee(e.target.value);
    setSelectedInput("timeInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handleDateBox = (e) => {
    setDatee(e.target.value);
    setSelectedInput("dateInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handleFileBox = (e) => {
    setFilee(e.target.value);
    setSelectedInput("fileInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handleImageBox = (e) => {
    setImagee(e.target.value);
    setSelectedInput("imageInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handleSignatureBox = (e) => {
    setSignaturee(e.target.value);
    setSelectedInput("signatureInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handleRangeBox = (e) => {
    setRangee(e.target.value);
    setSelectedInput("rangeInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handleLinkBox = (e) => {
    setLinkk(e.target.value);
    setSelectedInput("linkInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handleMenuuBar = (e) => {
    setMenuuBar(e.target.value);
    setSelectedInput("menuInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handleRadiooButton = (e) => {
    setRadiooButton(e.target.value);
    setSelectedInput("radioInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  const handleCheckkList = (e) => {
    setCheckkList(e.target.value);
    setSelectedInput("checkListInput");
    setUpdatedValue('')

    // Update the title of the correct field in the fields array
    setFields((prevFields) =>
      prevFields.map((field) =>
        field.uniqueId === customField.uniqueId
          ? { ...field, title: e.target.value } // Update title for this specific field
          : field
      )
    );
  };
  function handleEllipsisShow(index, uniqueId) {
    if (index >= 9) {
      setEllipsisPopup(ellipsisPopup === uniqueId ? null : uniqueId);
      sethideEllipsis(true);
      return;
    }
  }
  
  const handleOptionChange = (index, newValue, fieldName) => {
    if (fieldName === "radiobutton") {
      setRadioOptions((prev) =>
        prev.map((option, i) => (i === index ? newValue : option))
      );
    } else if (fieldName === "menubar") {
      setOptions((prev) =>
        prev.map((option, i) => (i === index ? newValue : option))
      );
    } else if (fieldName === "checklist") {
      setcheckListOptions((prev) =>
        prev.map((option, i) => (i === index ? newValue : option))
      );
    }
  };

  return (
    <>
      <ToastContainer />
      <FormContainer className="scrollable-content">
        <CrossIcon>
          <img
            onClick={handleCloseButtonClick}
            style={{
              backgroundColor: `#F8F8F8`,
              height: "18px",
              width: "18px",
              padding: "10px",
              borderRadius: "50%",
              cursor: "pointer",
            }}
            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
            alt="Close"
          />
        </CrossIcon>
        <Header>
          <FormTitle>
            <img
              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/UserIcon.svg" 
              alt="user"
              style={{ width: 26 + "px", height: 26 + "px" }}
            />
            <span
              style={{
                paddingTop: 2 + "px",
                paddingLeft: 10 + "px",
                fontSize: "larger",
              }}
            >
              Edit Client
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

        <>
          <span style={{ marginBottom: 18 + "px" }}></span>
          <>
            <FieldsContainer style={{ listStyleType: "none", padding: 0 }}>
              {fields.map((field, index) => (
                <>
                  <div key={field.uniqueId}
                    style={{
                      marginBottom: "8px",
                    }}
                  >
                    <DraggableField>
                      <div style={{ marginBottom: 8 + "px" }}>
                        {field.id >= 1 && field.id <= 8 && field.id !== 2 && field.id!==4 ? (
                          <>
                            <Icons
                              src={
                                field.id === focus
                                  ? field.coloredIcon
                                  : field.source
                              }
                            />
                            <span style={{ fontSize: "small" }}>
                              {field.text}
                            </span>
                          </>
                        ) : field.id === 2 ? (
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
                        ): field.id === 4 ? (
                                                  <>
                                                    <BarIcon
                                                      icon={faBars}
                                                      style={{
                                                        color: isLabelDropdownOpen ? "#C72C88" : "",
                                                      }}
                                                    />
                                                    <span style={{ fontSize: "small" }}>
                                                      {field.text}
                                                    </span>
                                                  </>
                                                )  : (
                          field.id >= 9 && (
                            <>
                              <Icons
                                src={
                                  `${field.id}-${index}` === focus
                                    ? field.coloredIcon
                                    : field.icon
                                }
                              />
                              <span style={{ fontSize: "small" }}>
                                {field.title}
                              </span>
                            </>
                          )
                        )}
                      </div>

                      {field.id === 2 ? (
                        <div ref={dropdownRef}>
                        <CustomDropdown
                          setIsDropdownOpen={setIsDropdownOpen}
                          isDropdownOpen={isDropdownOpen}
                          setIsLabelDropdownOpen={setIsLabelDropdownOpen}
                          isLabelDropdownOpen={isLabelDropdownOpen}
                          options={field.options}
                          placeholder={`Select ${field.text}`}
                          field={field.id}
                          value={formData[field.name]}
                          onClick={handleStatusDropdownClick}
                          onSelect={(value) => handleChange("status", value)}
                        />
                        </div>
                      ) : field.id === 4 ? (
                        
                        <div ref={labelDropdownRef}>
                        <LabelDropdown
                        setIsDropdownOpen={setIsLabelDropdownOpen}
                        isDropdownOpen={isLabelDropdownOpen}
                       options={field.options}
                       value={formData[field.name]}
                       field={field.id}
                       onClick={() => console.log("Dropdown toggled")}
                       isLabelDropdownOpen={isLabelDropdownOpen}
                       setIsLabelDropdownOpen={setIsLabelDropdownOpen} 
                       onSelect={(value) => handleChange("label", value)}
                     />
                     </div>
                      ) : field.id !== 2 &&
                        field.id >= 1 &&
                        field.id <= 8 &&
                        field.type === "select" ? (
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
                              field.id === focus ? "#C72C88" : "#ccc"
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
                              field.id === focus ? "#C72C88" : "#ccc"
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
                        field.id >= 1 &&
                        field.id <= 8 && (
                          <input
                            type={field.type || 'text'}
                            name={field.name}
                            value={formData[field.name || '']}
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
                                field.id === focus ? "#C72C88" : "#ccc"
                              }`,
                              width: "85%",
                              fontSize: "small",
                              outline: "none",
                            }}
                          />
                        )
                      )}

{field.id >= 9 &&
                      <EllipsisIcon
                        icon={faEllipsisH}
                        className="ellipsis-icon"
                        onClick={() => handleEllipsisShow(field.id,field.uniqueId)}
                      />
                      }
                      
                      {hideEllipsis === true && ellipsisPopup === field.uniqueId && (
                        <ShowEllipsisPopup>
                          <EllipsisPopup
                            fieldId = {field.uniqueId}
                            fieldValue ={field.id}
                            sethideEllipsis={sethideEllipsis}
                            handleFieldSelect={()=>handleFieldSelect(field.id)}
                            setUpdatedValue={setUpdatedValue}
                            setFields={setFields}
                            fields={fields}
                          />
                        </ShowEllipsisPopup>
                      )}
                      <ArrowUpDown
                        icon={faArrowDownUpAcrossLine}
                        className="arrow-icon"
                      />
                    </DraggableField>
                  </div>
                </>
              ))}
              {additionalFieldsData.map((field, index) => (
                <>
                  <div
                    style={{
                      marginBottom: "8px",
                    }}
                  >
                    <DraggableField>
                      <div style={{ marginBottom: 8 + "px" }}>
                        {field.id >= 9 && (
                          <>
                            <Icons
                              src={
                                `${field.id}-${index}` === focus
                                  ? field.coloredIcon
                                  : field.icon
                              }
                            />
                            <span style={{ fontSize: "small" }}>
                              {field.title}
                            </span>
                          </>
                        )}
                      </div>

                      {field.id >= 9 && field.name === "textbox" ? (
                          <input
                          value={field.value}
                          onChange={(e) =>
                            handleFieldChange(field.uniqueId, e.target.value)
                          }
                          type={field.type}
                          name={field.name}
                          onClick={() => {
                            handleFocus(`${field.id}-${index}`);
                          }}
                            maxLength={field.limit} // Enforce the character limit
                            required={field.require}
                            style={{
                              padding: "8px 8px",
                              borderRadius: "4px",
                              border: `1px solid ${
                                `${field.id}-${index}` === focus
                                  ? "#C72C88"
                                  : "#ccc"
                              }`,
                              width: "85%",
                              fontSize: "small",
                              outline: "none",
                            }}
                          />
                        ) : field.id >= 9 && field.name === "textarea" ? (
                          <input
                          value={field.value}
                          onChange={(e) =>
                            handleFieldChange(field.uniqueId, e.target.value)
                          }
                          type={field.type}
                          name={field.name}
                          onClick={() => {
                            handleFocus(`${field.id}-${index}`);
                          }}

                            maxLength={field.limit} // Enforce the character limit
                            required={field.require}
                            style={{
                              padding: "8px 8px",
                              borderRadius: "4px",
                              border: `1px solid ${
                                `${field.id}-${index}` === focus
                                  ? "#C72C88"
                                  : "#ccc"
                              }`,
                              width: "85%",
                              fontSize: "small",
                              outline: "none",
                            }}
                          />
                        ): field.id >= 9 && field.name === "email" ? (
                          <>
                            {field.multiple === true ? (
                              <EditMultiInput
                                field={field}
                                focus={focus}
                                handleFocus={handleFocus}
                                index={index}
                                handleChange={handleFieldChange}
                                
                              />
                            ) : (
                              <input
                                value={field.value}
                                onChange={(e) =>
                                  handleFieldChange(field.uniqueId, e.target.value)
                                }
                                type={field.type}
                                name={field.name}
                                onClick={() => {
                                  handleFocus(`${field.id}-${index}`);
                                }}
                                style={{
                                  padding: "8px 8px",
                                  borderRadius: "4px",
                                  border: `1px solid ${
                                    `${field.id}-${index}` === focus
                                      ? "#C72C88"
                                      : "#ccc"
                                  }`,
                                  width: "85%",
                                  fontSize: "small",
                                  outline: "none",
                                }}
                              />
                            )}
                          </>
                        ) : field.id >= 9 && field.name === "phone" ? (
                          <>
                            {field.multiple === true ? (
                              <MultiPhoneDropdown
                                field={field}
                                focus={focus}
                                handleFocus={handleFocus}
                                index={index}
                                handleChange={handleFieldChange}
                              />
                            ) : (
                              <input
                              value={field.value}
                              onChange={(e) =>
                                handleFieldChange(field.uniqueId, e.target.value)
                              }
                              type={field.type}
                              name={field.name}
                              onClick={() => {
                                handleFocus(`${field.id}-${index}`);
                              }}
                                style={{
                                  padding: "8px 8px",
                                  borderRadius: "4px",
                                  border: `1px solid ${
                                    `${field.id}-${index}` === focus
                                      ? "#C72C88"
                                      : "#ccc"
                                  }`,
                                  width: "85%",
                                  fontSize: "small",
                                  outline: "none",
                                }}
                              />
                            )}
                          </>
                        )  :field.id >= 9 && field.type === "text" ? (
                        <input
                          value={field.value}
                          onChange={(e) =>
                            handleFieldChange(field.uniqueId, e.target.value)
                          }
                          type={field.type}
                          name={field.name}
                          onClick={() => {
                            handleFocus(`${field.id}-${index}`);
                          }}
                          style={{
                            padding: "8px 8px",
                            borderRadius: "4px",
                            border: `1px solid ${
                              `${field.id}-${index}` === focus
                                ? "#C72C88"
                                : "#ccc"
                            }`,
                            width: "85%",
                            fontSize: "small",
                            outline: "none",
                          }}
                        />
                      ) : field.id >= 9 && field.type === "date" ? (
                        <>
                          <input
                            type="date"
                            name={field.name}
                            value={field.value}
                            onChange={(e) =>
                              handleFieldChange(field.uniqueId, e.target.value)
                            }
                            onClick={() => {
                              handleFocus(`${field.id}-${index}`);
                            }}
                            style={{
                              padding: "8px 8px",
                              borderRadius: "4px",
                              border: `1px solid ${
                                `${field.id}-${index}` === focus
                                  ? "#C72C88"
                                  : "#ccc"
                              }`,
                              width: "85%",
                              fontSize: "small",
                              outline: "none",
                            }}
                          />
                        </>
                      ) : field.id >= 9 && field.type === "file" ? (
                        <>
                          <FileUpload
                            field={{
                              name: "fileUpload",
                              id: `${field.id}`,
                            }}
                            index={index}
                            focus={focus}
                            onFocus={handleFocus}
                            onChange={handleFieldChange}
                            placeholder="Drag and drop files here, or "
                          />
                        </>
                      ) : field.id >= 9 && field.type === "image" ? (
                        <>
                          <ImageUpload
                            field={{
                              name: "imageUpload",
                              id: `${field.id}`,
                            }}
                            index={index}
                            focus={focus}
                            onFocus={handleFocus}
                            onChange={handleFieldChange}
                            placeholder="Drop your image here, or "
                          />
                        </>
                      ) : field.id >= 9 && field.type === "signature" ? (
                        <>
                          <input
                            type="text"
                            name={field.name}
                            value={field.value}
                            onChange={(e) =>
                              handleFieldChange(field.uniqueId, e.target.value)
                            }
                            onClick={() => {
                              handleFocus(`${field.id}-${index}`);
                            }}
                            style={{
                              padding: "8px 8px",
                              border: "none",
                              borderBottom: `1px solid ${
                                `${field.id}-${index}` === focus
                                  ? "#C72C88"
                                  : "#ccc"
                              }`,
                              width: "85%",
                              fontSize: "small",
                              outline: "none",
                            }}
                          />
                        </>
                      ) : field.id >= 9 && field.name === "menubar" ? (
                        <EditMenuBar
                          field={field}
                          focus={focus}
                          handleFocus={handleFocus}
                          index={index}
                          handleChange={handleFieldChange} // Pass handleChange from parent
                        />
                      ) : field.id >= 9 && field.name === "checklist" ? (
                        <EditChecklist
                          field={field}
                          focus={focus}
                          handleFocus={handleFocus}
                          index={index}
                          handleChange={handleFieldChange} // Pass handleChange from parent
                        />
                      ) : field.id >= 9 && field.name === "radiobutton" ? (
                        <EditRadio
                          field={field}
                          focus={focus}
                          handleFocus={handleFocus}
                          index={index}
                          handleChange={handleFieldChange} // Pass handleChange from parent
                        />
                      ) : (
                        field.id >= 9 &&
                        field.name === "linkresource" && (
                          <EditLink
                            field={field}
                            formData={formData}
                            handleChange={handleFieldChange}
                            handleFocus={handleFocus}
                            focus={focus}
                            index={index}
                          />
                          // <LinkDropdown field={field} focus={focus} handleFocus={handleFocus} index={index}/>
                        )
                      )}

{field.id >= 9 &&
                      <EllipsisIcon
                        icon={faEllipsisH}
                        className="ellipsis-icon"
                        onClick={() => handleEllipsisShow(field.id,field.uniqueId)}
                      />
                      }
                      
                      {hideEllipsis === true && ellipsisPopup === field.uniqueId && (
                        <ShowEllipsisPopup>
                          <EllipsisPopup
                            fieldId = {field.uniqueId}
                            fieldValue ={field.id}
                            sethideEllipsis={sethideEllipsis}
                            handleFieldSelect={()=>handleFieldSelect(field.id)}
                            setUpdatedValue={setUpdatedValue}
                            setFields={setAdditionalFieldsData}
                            fields={additionalFieldsData}
                          />
                        </ShowEllipsisPopup>
                      )}
                      <ArrowUpDown
                        icon={faArrowDownUpAcrossLine}
                        className="arrow-icon"
                      />
                    </DraggableField>
                  </div>
                </>
              ))}
            </FieldsContainer>
          </>
        </>
        {isModalOpen && (
          <ModalOverlay>
            <ModalContent>
              <img
                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/WarningIcon.svg"
                alt="Delete"
                style={{
                  verticalAlign: "middle",
                }}
              />

              <h1 style={{ color: "#f44336" }}>Warning</h1>
              <h3>Unsaved Changes!</h3>
              <p>
                You have unsaved changes. Do you want to save or discard them?
              </p>

              <DiscardButton onClick={handleDiscard}>Discard</DiscardButton>
              <SaveButton onClick={handleSave}>Save</SaveButton>
            </ModalContent>
          </ModalOverlay>
        )}
        {isSuccessModalOpen && (
          <SuccessModalOverlay>
            <SuccessModalContent>
              <img
                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/UpdateIcon.svg"
                alt="Delete"
                style={{
                  verticalAlign: "middle",
                }}
              />
              <h2 style={{ color: "#10898f  " }}>CONGRATS</h2>
              <h5>New Client is added</h5>
              <p>The client’s details have been successfully saved!</p>
              <div>
                <CancelButton onClick={() => setIsSuccessModalOpen(false)}>
                  Cancel
                </CancelButton>
                <ConfirmButton onClick={closeSuccessModal}>Yes</ConfirmButton>
              </div>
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
                <ClosePopup
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                  onClick={() => setIsAddFieldPopupOpen(false)}
                  alt="close Icon"
                />
              </div>

              <FieldGrid>
                {fieldOptions.map((field, index) => (
                  <FieldButton
                    key={field.uniqueId}
                    index={index}
                    onClick={() => {
                      handleFieldSelect(field.id);
                      setIsAddFieldPopupOpen(false);
                    }}
                  >
                    <FieldIcon>
                      <img
                        src={field.source}
                        alt="field Icons"
                        style={{ height: 23 + "px" }}
                      />
                    </FieldIcon>
                    {field.text}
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
              {customField.name === "textbox" && (
                <>
                  <div style={{ height: 68 + "vh" }}>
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
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                        onClick={() => setIsCustomizationPopupOpen(false)}
                        alt="close Icon"
                      />
                    </div>
                    <div>
                      <TitleDiv>
                        {" "}
                        <img
                          src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                          height={13}
                          alt=""
                          style={{ marginRight: 10 + "px" }}
                        />
                        Title
                      </TitleDiv>
                      <TitleInput
                        type="text"
                        placeholder="Add Name"
                        value={texttBox|| updatedValue}
                        onChange={handleTitleChange}
                      />
                    </div>
                    <div>
                    <TextBoxPopup
                        texttBox={texttBox}
                        setRequire={setRequire}
                        require={require}
                        setCharLimit={setCharLimit}
                        charLimit={charLimit}
                        handleTextBoxCount={handleTextBoxCount}
                      />
                    </div>
                  </div>
                </>
              )}
              {/* Customization for Text Area */}
              {customField.name === "textarea" && (
                <>
                  <div style={{ height: 68 + "vh" }}>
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
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                        onClick={() => setIsCustomizationPopupOpen(false)}
                        alt="close Icon"
                      />
                    </div>
                    <div>
                      <TitleDiv>
                        {" "}
                        <img
                          src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                          alt=""
                          style={{ marginRight: 10 + "px" }}
                        />
                        Title
                      </TitleDiv>
                      <TitleInput
                        type="text"
                        placeholder="Add Name"
                        value={texttArea || updatedValue}
                        onChange={handleTexttArea}
                      />
                    </div>
                    <div>
                      <TextAreaPopup texttArea={texttArea} setRequireArea={setRequireArea} requireArea={requireArea} />
                    </div>
                  </div>
                </>
              )}
              {/* Customization for Description Box */}
              {customField.name === "description" && (
                <>
                  <div style={{ height: 66 + "vh" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div></div>
                      <CustomLabel>DESCRIPTION</CustomLabel>
                      <ClosePopup
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                        onClick={() => setIsCustomizationPopupOpen(false)}
                        alt="close Icon"
                      />
                    </div>
                    <div>
                      <TitleDiv>
                        {" "}
                        <img
                          src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                          height={13}
                          alt=""
                          style={{ marginRight: 10 + "px" }}
                        />
                        Title
                      </TitleDiv>
                      <TitleInput
                        type="text"
                        placeholder="Add Name"
                        value={descriptionnBox || updatedValue}
                        onChange={handleDescriptionnBox}
                      />
                    </div>
                    <div>
                      <DescriptionPopup descriptionnBox={descriptionnBox}  requireDescription={requireDescription}
                        setRequireDescription={setRequireDescription}/>
                    </div>
                  </div>
                </>
              )}

              {/* Customization for Radio Button */}
              {customField.name === "radiobutton" && (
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
                      src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                      onClick={() => setIsCustomizationPopupOpen(false)}
                      alt="close Icon"
                    />
                  </div>
                  <div>
                    <TitleDiv>
                      {" "}
                      <img
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                        height={13}
                        alt=""
                        style={{ marginRight: 10 + "px" }}
                      />
                      Title
                    </TitleDiv>
                    <TitleInput
                      type="text"
                      placeholder="Add Name"
                      value={radiooButton || updatedValue}
                      onChange={handleRadiooButton}
                    />
                  </div>
                  <div>
                    <RadioButtonPopup
                      AddOption={handleAddOptions}
                      radioOptions={radioOptions}
                      OptionChange={handleOptionChange}
                      FilterOption={handleOptionFilter}
                      radiooButton={radiooButton}
                      requireRadio={requireRadio}
                      setRequireRadio={setRequireRadio}
                      choices={choices}
                      setChoices={setChoices}
                    />
                  </div>
                </>
              )}
              {/* Customization for Menu BAR */}
              {customField.name === "menubar" && (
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
                      src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                      onClick={() => setIsCustomizationPopupOpen(false)}
                      alt="close Icon"
                    />
                  </div>
                  <div>
                    <TitleDiv>
                      {" "}
                      <img
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                        height={13}
                        alt=""
                        style={{ marginRight: 10 + "px" }}
                      />
                      Title
                    </TitleDiv>
                    <TitleInput
                      type="text"
                      placeholder="Add Name"
                      value={menuuBar || updatedValue}
                      onChange={handleMenuuBar}
                    />
                  </div>
                  <div>
                    <MenuBarPopup
                      AddOption={handleAddOptions}
                      options={options}
                      OptionChange={handleOptionChange}
                      FilterOption={handleOptionFilter}
                      menuuBar={menuuBar}
                      requireMenu={requireMenu}
                      setRequireMenu={setRequireMenu}
                      choices={choices}
                      setChoices={setChoices}
                    />
                  </div>
                </>
              )}
              {/* Customization for Check List */}
              {customField.name === "checklist" && (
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
                    <ClosePopup
                      src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                      onClick={() => setIsCustomizationPopupOpen(false)}
                      alt="close Icon"
                    />
                  </div>
                  <div> 
                    <TitleDiv>
                      {" "}
                      <img
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                        height={13}
                        alt=""
                        style={{ marginRight: 10 + "px" }}
                      />
                      Title
                    </TitleDiv>
                    <TitleInput
                      type="text"
                      placeholder="Add Name"
                      value={checkkList || updatedValue}
                      onChange={handleCheckkList}
                    />
                  </div>
                  <div>
                    <CheckListPopup
                      AddOption={handleAddOptions}
                      checkListOptions={checkListOptions}
                      OptionChange={handleOptionChange}
                      FilterOption={handleOptionFilter}
                      checkkList={checkkList}
                      requireChecklist={requireChecklist}
                      setRequireChecklist={setRequireChecklist}
                      choices={choices}
                      setChoices={setChoices}
                    />
                  </div>
                </>
              )}
              {customField.name === "email" && (
                <>
                  <div style={{ height: 68 + "vh" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div></div>
                      <CustomLabel>EMAIL</CustomLabel>
                      <ClosePopup
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                        onClick={() => setIsCustomizationPopupOpen(false)}
                        alt="close Icon"
                      />
                    </div>
                    <div>
                      <TitleDiv>
                        {" "}
                        <img
                          src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                          height={13}
                          alt=""
                          style={{ marginRight: 10 + "px" }}
                        />
                        Title
                      </TitleDiv>
                      <TitleInput
                        type="text"
                        placeholder="Email"
                        value={emaill || updatedValue}
                        onChange={handleEmailBox}
                      />
                    </div>
                    <div>
                      <EmailPopup emaill={emaill} requireEmail={requireEmail}
                        setRequireEmail={setRequireEmail} multiple={multiple}
                        setMultiple={setMultiple} />
                    </div>
                  </div>
                </>
              )}
              {customField.name === "phone" && (
                <>
                  <div style={{ height: 68 + "vh" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div></div>
                      <CustomLabel>PHONE</CustomLabel>
                      <ClosePopup
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                        onClick={() => setIsCustomizationPopupOpen(false)}
                        alt="close Icon"
                      />
                    </div>
                    <div>
                      <TitleDiv>
                        {" "}
                        <img
                          src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                          height={13}
                          alt=""
                          style={{ marginRight: 10 + "px" }}
                        />
                        Title
                      </TitleDiv>
                      <TitleInput
                        type="text"
                        placeholder="Phone"
                        value={phonee || updatedValue}
                        onChange={handlePhoneBox}
                      />
                    </div>
                    <div>
                      <PhonePopup phonee={phonee} requirePhone={requirePhone}
                        setRequirePhone={setRequirePhone} multiple={multiple}
                        setMultiple={setMultiple}/>
                    </div>
                  </div>
                </>
              )}
              {customField.name === "date" && (
                <>
                  <div style={{ height: 68 + "vh" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div></div>
                      <CustomLabel>DATE</CustomLabel>
                      <ClosePopup
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                        onClick={() => setIsCustomizationPopupOpen(false)}
                        alt="close Icon"
                      />
                    </div>
                    <div>
                      <TitleDiv>
                        {" "}
                        <img
                          src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                          height={13}
                          alt=""
                          style={{ marginRight: 10 + "px" }}
                        />
                        Title
                      </TitleDiv>
                      <TitleInput
                        type="text"
                        placeholder="Date"
                        value={datee || updatedValue}
                        onChange={handleDateBox}
                      />
                    </div>
                    <div>
                      <DatePopup datee={datee} requireDate={requireDate}
                        setRequireDate={setRequireDate} />
                    </div>
                  </div>
                </>
              )}
              {customField.name === "files" && (
                <>
                  <div style={{ height: 68 + "vh" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div></div>
                      <CustomLabel>FILES</CustomLabel>
                      <ClosePopup
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                        onClick={() => setIsCustomizationPopupOpen(false)}
                        alt="close Icon"
                      />
                    </div>
                    <div>
                      <TitleDiv>
                        {" "}
                        <img
                          src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                          height={13}
                          alt=""
                          style={{ marginRight: 10 + "px" }}
                        />
                        Title
                      </TitleDiv>
                      <TitleInput
                        type="text"
                        placeholder="Files"
                        value={filee || updatedValue}
                        onChange={handleFileBox}
                      />
                    </div>
                    <div>
                      <FilePopup filee={filee} requireFile={requireFile}
                        setRequireFile={setRequireFile} />
                    </div>
                  </div>
                </>
              )}
              {customField.name === "image" && (
                <>
                  <div style={{ height: 68 + "vh" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div></div>
                      <CustomLabel>IMAGE</CustomLabel>
                      <ClosePopup
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                        onClick={() => setIsCustomizationPopupOpen(false)}
                        alt="close Icon"
                      />
                    </div>
                    <div>
                      <TitleDiv>
                        {" "}
                        <img
                          src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                          height={13}
                          alt=""
                          style={{ marginRight: 10 + "px" }}
                        />
                        Title
                      </TitleDiv>
                      <TitleInput
                        type="text"
                        placeholder="Image"
                        value={imagee || updatedValue}
                        onChange={handleImageBox}
                      />
                    </div>
                    <div>
                      <ImagePopup imagee={imagee} requireImage={requireImage}
                        setRequireImage={setRequireImage}/>
                    </div>
                  </div>
                </>
              )}
              {customField.name === "signature" && (
                <>
                  <div style={{ height: 68 + "vh" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div></div>
                      <CustomLabel>SIGNATURE</CustomLabel>
                      <ClosePopup
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                        onClick={() => setIsCustomizationPopupOpen(false)}
                        alt="close Icon"
                      />
                    </div>
                    <div>
                      <TitleDiv>
                        {" "}
                        <img
                          src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                          height={13}
                          alt=""
                          style={{ marginRight: 10 + "px" }}
                        />
                        Title
                      </TitleDiv>
                      <TitleInput
                        type="text"
                        placeholder="Signature"
                        value={signaturee || updatedValue}
                        onChange={handleSignatureBox}
                      />
                    </div>
                    <div>
                      <SignaturePopup signaturee={signaturee} requireSignature={requireSignature}
                        setRequireSignature={setRequireSignature} />
                    </div>
                  </div>
                </>
              )}
              {customField.name === "range" && (
                <>
                  <div style={{ height: 68 + "vh" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div></div>
                      <CustomLabel>RANGE</CustomLabel>
                      <ClosePopup
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                        onClick={() => setIsCustomizationPopupOpen(false)}
                        alt="close Icon"
                      />
                    </div>
                    <div>
                      <TitleDiv>
                        {" "}
                        <img
                          src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                          height={13}
                          alt=""
                          style={{ marginRight: 10 + "px" }}
                        />
                        Title
                      </TitleDiv>
                      <TitleInput
                        type="text"
                        placeholder="Range"
                        value={rangee || updatedValue}
                        onChange={handleRangeBox}
                      />
                    </div>
                    <div>
                      <RangePopup rangee={rangee} requireRange={requireRange}
                        setRequireRange={setRequireRange}/>
                    </div>
                  </div>
                </>
              )}
              {customField.name === "linkresource" && (
                <>
                  <div style={{ height: 68 + "vh" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div></div>
                      <CustomLabel>LINK RESOURCE</CustomLabel>
                      <ClosePopup
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                        onClick={() => setIsCustomizationPopupOpen(false)}
                        alt="close Icon"
                      />
                    </div>
                    <div>
                      <TitleDiv>
                        {" "}
                        <img
                          src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                          height={13}
                          alt=""
                          style={{ marginRight: 10 + "px" }}
                        />
                        Title
                      </TitleDiv>
                      <TitleInput
                        type="text"
                        placeholder="Link Resource"
                        value={linkk || updatedValue}
                        onChange={handleLinkBox}
                      />
                    </div>
                    <div>
                      <LinkPopup linkk={linkk} linkOptions={linkOptions} requireLink={requireLink}
                        setRequireLink={setRequireLink}/>
                    </div>
                  </div>
                </>
              )}
              {customField.name === "fullname" && (
                <>
                  <div style={{ height: 68 + "vh" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div></div>
                      <CustomLabel>FULL NAME</CustomLabel>
                      <ClosePopup
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                        onClick={() => setIsCustomizationPopupOpen(false)}
                        alt="close Icon"
                      />
                    </div>
                    <div>
                      <TitleDiv>
                        {" "}
                        <img
                          src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                          height={13}
                          alt=""
                          style={{ marginRight: 10 + "px" }}
                        />
                        Title
                      </TitleDiv>
                      <TitleInput
                        type="text"
                        placeholder="Full Name"
                        value={namee || updatedValue}
                        onChange={handleNameBox}
                      />
                    </div>
                    <div>
                      <FullNamePopup
                        namee={namee}
                        requireName={requireName}
                        setRequireName={setRequireName}
                      />
                    </div>
                  </div>
                </>
              )}
              {customField.name === "address" && (
                <>
                  <div style={{ height: 68 + "vh" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div></div>
                      <CustomLabel>ADDRESS</CustomLabel>
                      <ClosePopup
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                        onClick={() => setIsCustomizationPopupOpen(false)}
                        alt="close Icon"
                      />
                    </div>
                    <div>
                      <TitleDiv>
                        {" "}
                        <img
                          src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                          height={13}
                          alt=""
                          style={{ marginRight: 10 + "px" }}
                        />
                        Title
                      </TitleDiv>
                      <TitleInput
                        type="text"
                        placeholder="Address"
                        value={addresss || updatedValue}
                        onChange={handleAddressBox}
                      />
                    </div>
                    <div>
                      <AddressPopup
                        addresss={addresss}
                        requireAddress={requireAddress}
                        setRequireAddress={setRequireAddress}
                      />
                    </div>
                  </div>
                </>
              )}
              {customField.name === "time" && (
                <>
                  <div style={{ height: 68 + "vh" }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div></div>
                      <CustomLabel>TIME</CustomLabel>
                      <ClosePopup
                        src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
                        onClick={() => setIsCustomizationPopupOpen(false)}
                        alt="close Icon"
                      />
                    </div>
                    <div>
                      <TitleDiv>
                        {" "}
                        <img
                          src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg"
                          height={13}
                          alt=""
                          style={{ marginRight: 10 + "px" }}
                        />
                        Title
                      </TitleDiv>
                      <TitleInput
                        type="text"
                        placeholder="Time"
                        value={timee || updatedValue}
                        onChange={handleTimeBox}
                      />
                    </div>
                    <div>
                      <TimePopup
                        timee={timee}
                        requireTime={requireTime}
                        setRequireTime={setRequireTime}
                      />
                    </div>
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
              <span>Project Details</span>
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
          <>
            <>
              <FieldsContainer
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "16px", // space between fields
                }}
              >
                {projectFields.map((field, index) => (
                <>
                  <div
                      style={{
                        // If only 1 field, it should take 50% of the row width. Otherwise, 50% for eachdscdscdsc.
                        width:
                          fields.length === 1
                            ? "calc(25% - 8px)"
                            : "calc(50% - 8px)",
                        marginBottom: "-8px", // Space between rows
                      }}
                    >
                    <DraggableField>
                      <div style={{ marginBottom: 8 + "px" }}>
                        {field.id >= 9 && (
                          <>
                            <Icons
                              src={
                                `${field.id}-${index+10}` === focus
                                  ? field.coloredIcon
                                  : field.icon
                              }
                            />
                            <span style={{ fontSize: "small" }}>
                              {field.title}
                            </span>
                          </>
                        )}
                      </div>

                      {field.id >= 9 && field.name === "textbox" ? (
                          <input
                          value={field.value}
                          onChange={(e) =>
                            handleProjectFieldChange(field.uniqueId, e.target.value)
                          }
                            type={field.type}
                            name={field.name}
                            maxLength={field.limit} // Enforce the character limit
                            required={field.require}
                            onClick={() => {
                              handleFocus(`${field.id}-${index+10}`);
                            }}
                            style={{
                              padding: "8px 8px",
                              borderRadius: "4px",
                              border: `1px solid ${
                                `${field.id}-${index+10}` === focus
                                  ? "#C72C88"
                                  : "#ccc"
                              }`,
                              width: "85%",
                              fontSize: "small",
                              outline: "none",
                            }}
                          />
                        ) : field.id >= 9 && field.name === "textarea" ? (
                          <input
                          value={field.value}
                          onChange={(e) =>
                            handleProjectFieldChange(field.uniqueId, e.target.value)
                          }
                            type={field.type}
                            name={field.name}
                            maxLength={field.limit} // Enforce the character limit
                            required={field.require}
                            onClick={() => {
                              handleFocus(`${field.id}-${index+10}`);
                            }}
                            style={{
                              padding: "8px 8px",
                              borderRadius: "4px",
                              border: `1px solid ${
                                `${field.id}-${index+10}` === focus
                                  ? "#C72C88"
                                  : "#ccc"
                              }`,
                              width: "85%",
                              fontSize: "small",
                              outline: "none",
                            }}
                          />
                        ) : field.id >= 9 && field.type === "date" ? (
                          <>
                            <input
                              value={field.value}
                              onChange={(e) =>
                                handleProjectFieldChange(field.uniqueId, e.target.value)
                              }
                                type={field.type}
                                name={field.name}
                              onClick={() => {
                                handleFocus(`${field.id}-${index+10}`);
                              }}
                              style={{
                                padding: "8px 8px",
                                borderRadius: "4px",
                                border: `1px solid ${
                                  `${field.id}-${index+10}` === focus
                                    ? "#C72C88"
                                    : "#ccc"
                                }`,
                                width: "85%",
                                fontSize: "small",
                                outline: "none",
                              }}
                            />
                          </>
                        ) : field.id >= 9 && field.name === "email" ? (
                          <>
                            {field.multiple === true ? (
                              <EditMultiInput
                                field={field}
                                focus={focus}
                                handleFocus={handleFocus}
                                index={index+10}
                                handleChange={handleProjectFieldChange}
                                
                              />
                            ) : (
                              <input
                                type="email"
                                name={field.name}
                            value={field.value}
                            onChange={(e) =>
                              handleProjectFieldChange(field.uniqueId, e.target.value)
                            }
                                onClick={() => {
                                  handleFocus(`${field.id}-${index+10}`);
                                }}
                                style={{
                                  padding: "8px 8px",
                                  borderRadius: "4px",
                                  border: `1px solid ${
                                    `${field.id}-${index+10}` === focus
                                      ? "#C72C88"
                                      : "#ccc"
                                  }`,
                                  width: "85%",
                                  fontSize: "small",
                                  outline: "none",
                                }}
                              />
                            )}
                          </>
                        ) : field.id >= 9 && field.name === "phone" ? (
                          <>
                            {field.multiple === true ? (
                              <MultiPhoneDropdown
                                field={field}
                                focus={focus}
                                handleFocus={handleFocus}
                                index={index+10}
                                handleChange={handleProjectFieldChange}
                              />
                            ) : (
                              <input
                                type="tel"
                                name={field.name}
                            value={field.value}
                            onChange={(e) =>
                              handleProjectFieldChange(field.uniqueId, e.target.value)
                            }
                                onClick={() => {
                                  handleFocus(`${field.id}-${index+10}`);
                                }}
                                style={{
                                  padding: "8px 8px",
                                  borderRadius: "4px",
                                  border: `1px solid ${
                                    `${field.id}-${index+10}` === focus
                                      ? "#C72C88"
                                      : "#ccc"
                                  }`,
                                  width: "85%",
                                  fontSize: "small",
                                  outline: "none",
                                }}
                              />
                            )}
                          </>
                        ) : field.id >= 9 && field.type === "text" ? (
                          <>
                            <input
                              type={field.type}
                              name={field.name}
                            value={field.value}
                            onChange={(e) =>
                              handleProjectFieldChange(field.uniqueId, e.target.value)
                            }
                              onClick={() => {
                                handleFocus(`${field.id}-${index+10}`);
                              }}
                              style={{
                                padding: "8px 8px",
                                borderRadius: "4px",
                                border: `1px solid ${
                                  `${field.id}-${index+10}` === focus
                                    ? "#C72C88"
                                    : "#ccc"
                                }`,
                                width: "85%",
                                fontSize: "small",
                                outline: "none",
                              }}
                            />
                          </>
                        ) : field.id >= 9 && field.type === "file" ? (
                          <>
                            <FileUpload
                              field={{
                                name: "fileUpload",
                                id: `${field.id}`,
                              }}
                              index={index+10}
                              focus={focus}
                              onFocus={handleFocus}
                              onChange={handleProjectFieldChange}
                              placeholder="Drag and drop files here, or "
                            />
                          </>
                        ) : field.id >= 9 && field.type === "image" ? (
                          <>
                            <ImageUpload
                              field={{
                                name: "imageUpload",
                                id: `${field.id}`,
                              }}
                              index={index+10}
                              focus={focus}
                              onFocus={handleFocus}
                              handleChange={handleProjectFieldChange} // Pass handleChange from parent
                              placeholder="Drop your image here, or "
                            />
                          </>
                        ) : field.id >= 9 && field.type === "signature" ? (
                          <>
                            <input
                              type="text"
                              name={field.name}
                            value={field.value}
                            onChange={(e) =>
                              handleProjectFieldChange(field.uniqueId, e.target.value)
                            }
                            onClick={() => {
                              handleFocus(`${field.id}-${index+10}`);
                            }}
                              style={{
                                padding: "8px 8px",
                                border: "none",
                                borderBottom: `1px solid ${
                                  `${field.id}-${index+10}` === focus
                                    ? "#C72C88"
                                    : "#ccc"
                                }`,
                                width: "85%",
                                fontSize: "small",
                                outline: "none",
                              }}
                            />
                          </>
                        ) : field.id >= 9 && field.name === "menubar" ? (
                          <EditMenuBar
                            field={field}
                            index={index+10}
                            handleFocus={handleFocus}
                            focus={focus}
                            handleChange={handleProjectFieldChange} // Pass handleChange from parent
                          />
                        ) : field.id >= 9 && field.name === "checklist" ? (
                          <EditChecklist
                            field={field}
                            focus={focus}
                            handleFocus={handleFocus}
                            index={index+10}
                            handleChange={handleProjectFieldChange} // Pass handleChange from parent
                          />
                        ) : field.id >= 9 && field.name === "radiobutton" ? (
                          <EditRadio
                            field={field}
                            focus={focus}
                            handleFocus={handleFocus}
                            index={index+10}
                            handleChange={handleProjectFieldChange} // Pass handleChange from parent
                          />
                        ) : (
                          field.id >= 9 &&
                          field.name === "linkresource" && (
                            <EditLink
                              field={field}
                              formData={formData}
                              handleChange={handleProjectFieldChange}
                              handleFocus={handleFocus}
                              focus={focus}
                              index={index+10}
                            />
                            // <LinkDropdown field={field} focus={focus} handleFocus={handleFocus} index={index}/>
                          )
                        )}
                      {field.id >= 9 &&
                      <EllipsisIcon
                        icon={faEllipsisH}
                        className="ellipsis-icon"
                        onClick={() => handleEllipsisShow(field.id,field.uniqueId)}
                      />
                      }
                      
                      {hideEllipsis === true && ellipsisPopup === field.uniqueId && (
                        <ShowEllipsisPopup>
                          <EllipsisPopup
                            fieldId = {field.uniqueId}
                            fieldValue ={field.id}
                            sethideEllipsis={sethideEllipsis}
                            handleFieldSelect={()=>handleFieldSelect(field.id)}
                            setUpdatedValue={setUpdatedValue}
                            setFields={setProjectFields}
                            fields={projectFields}
                          />
                        </ShowEllipsisPopup>
                      )}
                      <ArrowUpDown
                        icon={faArrowDownUpAcrossLine}
                        className="arrow-icon"
                      />
                    </DraggableField>
                  </div>
                </>
              ))}
              </FieldsContainer>
            </>
          </>
        </SectionWrapper>
      </FormContainer>
    </>
  );
};

export default EditContact;
