import React, { useState } from "react";
import styled from "styled-components";
import Checkbox from "@mui/material/Checkbox";
import { MdKeyboardArrowRight } from "react-icons/md";
import { RiArrowDropDownLine } from "react-icons/ri";
import axios from "axios";
import { Interests } from "@mui/icons-material";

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
  padding: 40px;
  width: 70%;
  height: 78%; /* Consistent height for all steps */
  border-radius: 10px;
  text-align: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
`;

const Header = styled.div`
  margin-bottom: 20px;
`;

const ProgressBarContainer = styled.div`
  margin-top: 20px;
  position: relative;
  top: -6.5vh;
`;

const ProgressBar = styled.div`
  background: #e0e0e0;
  height: 5px;
  border-radius: 5px;
  overflow: hidden;
  width: 100%;
`;

const Progress = styled.div`
  width: ${(props) => props.progress}%;
  background: #10898f;
  height: 100%;
  transition: width 0.3s ease;
`;

const StepIndicatorRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 20px;
`;

const StepIndicator = styled.p`
  font-size: 14px;
  color: #666;
  margin: 0;
`;

const NavigationButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 10px 20px;
  background: white;
  color: #10898f;
  border: none;
  border-radius: 5px;
  font-weight: bold;
  cursor: pointer;
  &:hover {
    background: #f7f7f7;
  }
`;
const PlaceholderButton = styled.div`
  width: 88px; /* Matches the width of the Back button for alignment */
  height: 40px; /* Matches the height of the buttons */
`;

const ContentArea = styled.div`
  flex-grow: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 16px;
`;

const FormWrapper = styled.div`
  margin: 0 auto;
  width: 50%;
`;
const FormWrapper2ndScreen = styled.div`
  margin: 0 auto;
  width: 100%;
`;

const InputParentWrapper = styled.div`
  display: flex;
  flex-direction: row;
  width: 150%;
  margin-left: -125px;
  margin-top: 60px;
  margin-bottom: 40px;
`;
const CompanyinputWrapper = styled.div`
  width: 60%;
`;

const CompanyIndustryWrapper = styled.div`
  width: 50%;

  margin-left: 80px;
  position: relative;
  left: -4vh;
`;
const IndustryInput = styled.input`
  padding: 10px;
  width: 125%;
  border-radius: 10px;
  border: 1px solid #ccc;
  margin-bottom: 20px;
  margin-left: -2px;
  // Remove focus styles or keep them minimal
  &:focus {
    outline: none; // Remove default focus outline
    border: 1px solid #ccc; // Maintain the same border color when focused
    box-shadow: none; // Remove any default focus shadow
  }
`;

const Parentlabel = styled.div`
  margin-left: -130px;
  width: 100%;
  position: relative;
  bottom: 4vh;
`;

const Label = styled.label`
  display: block;
  font-size: 14px;
  font-weight: 400;
  font-family: "Roboto";
  text-align: left;
  margin-bottom: 10px;
`;

const CompanyInput = styled.input`
  padding: 10px;
  width: 100%;
  border-radius: 10px;
  border: 1px solid #ccc;
  margin-bottom: 20px;
  &:focus {
    outline: none; // Remove default focus outline
    border: 1px solid #ccc; // Maintain the same border color when focused
    box-shadow: none; // Remove any default focus shadow
  }
`;

const SelectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 10px;
`;

const SelectionRow = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  gap: 28px;
  flex-direction: row;
`;

const SelectionButton = styled.button`
  height: 98%;
  width: 10vw;
  padding: 10px;
  border: 1px solid ${(props) => (props.selected ? "#C72C88" : "#ccc")};
  border-radius: 10px;
  background: ${(props) =>
    props.selected ? "RGBA(199, 44, 136, 0.2)" : "white"};
  color: ${(props) => (props.selected ? "black" : "#333")};
  cursor: pointer;

  &:hover {
    border-color: ${(props) => (props.selected ? "#10898f" : "#888")};
  }
`;
const SelectionButton2ndScreen = styled.button`
  flex: 1 1 20%;
  max-width: 20%;
  padding: 10px;
  border: 1px solid ${(props) => (props.selected ? "#C72C88" : "#ccc")};
  border-radius: 10px;
  background: ${(props) =>
    props.selected ? "RGBA(199, 44, 136, 0.2)" : "white"};
  color: ${(props) => (props.selected ? "black" : "#333")};
  cursor: pointer;

  &:hover {
    border-color: ${(props) => (props.selected ? "#10898f" : "#888")};
  }
`;

const Link = styled.a`
  color: #10898f;
  cursor: pointer;

  &:hover {
    color: #0a7b5a; /* Darker shade on hover */
  }
`;

const DropdownIconWrapper = styled.div`
  position: absolute;
  right: -70px;
  top: 52%;
  transform: translateY(-50%);
  cursor: pointer;
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background: white;
  border: 1px solid #ccc;
  border-radius: 10px;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
  z-index: 10;
`;

const DropdownOption = styled.div`
  padding: 10px;
  cursor: pointer;
  &:hover {
    background-color: #f0f0f0;
  }
`;

const FormWrapper3rdScreen = styled.div`
  margin: 0 auto;
  width: 100%;
`;

const Accountprofilediv = styled.div`
  background-color: white;
  position: relative;
  top: -23vh;
`;
const Accountpara = styled.p`
  font-size: 14px;
  font-weight: 500;
  line-height: 25.28px;
  background-color: white;
  width: 40%;
  color: #d8d8d8;
  margin-left: 28vh;
`;

const Whatbringsdiv = styled.div`
  background-color: yellow;
  position: relative;
  top: -22vh;
`;

const Whatbringspara = styled.p`
  font-size: 12px;
  font-family: "Roboto";
  font-weight: 400;
  line-height: 24px;
  float: left;
`;

const SelectionButton3rdScreen = styled.button`
  flex: 1 1 120%;
  max-width: 20%;
  padding: 10px;
  border: 1px solid ${(props) => (props.selected ? "#C72C88" : "#ccc")};
  border-radius: 10px;
  background: ${(props) =>
    props.selected ? "RGBA(199, 44, 136, 0.2)" : "white"};
  color: ${(props) => (props.selected ? "black" : "#333")};
  cursor: pointer;

  &:hover {
    border-color: ${(props) => (props.selected ? "#10898f" : "#888")};
  }
`;

const SelectionButton4thScreen = styled.button`
  flex: 1 1 140%;
  max-width: 23%;
  min-width: 23%;
  padding: 10px;

  border: 1px solid ${(props) => (props.selected ? "#C72C88" : "#ccc")};
  border-radius: 10px;
  background: ${(props) =>
    props.selected ? "RGBA(199, 44, 136, 0.2)" : "white"};
  color: ${(props) => (props.selected ? "black" : "#333")};
  cursor: pointer;

  &:hover {
    border-color: ${(props) => (props.selected ? "#10898f" : "#888")};
  }
`;

const FormWrapper4thScreen = styled.div`
  margin: 0 auto;
  width: 100%;
`;

const FieldsPara = styled.p`
  font-family: "Poppins";
  font-weight: 600;
  font-size: 14px;
  line-height: 25.28px;
  position: relative;
  top: -18vh;
`;

const FieldsMinMaxdiv = styled.div`
  position: relative;
  top: -23vh;
`;

const FieldsMinMaxPara = styled.p`
  font-family: "Poppins";
  font-size: 13px;
  line-height: 22.12px;
  font-weight: 400;
  color: #d8d8d8;
  float: left;
  position: relative;
  left: -3vh;
`;
const FormWrapper5thScreen = styled.div`
  margin: 0 auto;
  width: 100%;
`;

const InviteEmailDiv = styled.div`
  background-color: white;
  position: relative;
  top: -8vh;
`;

const InviteInfoBox = styled.div`
  width: 4.9vw;
  height: 6.15vh;
  background-color: rgba(216, 216, 216, 0.15);
  margin-left: 103vh;
  position: relative;
  top: 7.31vh;
  left: 2.68vh;
  border: 1px solid #d8d8d8;
  border-bottom-right-radius: 8px;
  border-top-right-radius: 8px;
  font-size: 13px;
  text-align: center;
  justify-content: center;
  line-height: 6.18vh;
  font-family: "Roboto";
  font-weight: 400;
  color: #303030;
`;

const InviteInputDiv = styled.div`
  display: flex;
  flex-direction: column;
  background-color: white;
  margin-top: -13vh;
`;

const InviteInput = styled.input`
  width: 35vw;
  height: 6vh;
  border-radius: 10px;
  border: 1px solid #d8d8d8;
  margin: 5px;
  display: flex;
  justify-content: center;

  &:focus {
    outline: none; // Remove default focus outline
    border: 1px solid #ccc; // Maintain the same border color when focused
    box-shadow: none; // Remove any default focus shadow
  }
`;

const FormWrapper6thScreen = styled.div`
  margin: 0 auto;
  width: 100%;
`;

const SelectionButton6thScreen = styled.button`
  flex: 1 1 140%;
  max-width: 19.5%;
  min-width: 19.5%;
  padding: 10px;

  border: 1px solid ${(props) => (props.selected ? "#C72C88" : "#ccc")};
  border-radius: 10px;
  background: ${(props) =>
    props.selected ? "RGBA(199, 44, 136, 0.2)" : "white"};
  color: ${(props) => (props.selected ? "black" : "#333")};
  cursor: pointer;

  &:hover {
    border-color: ${(props) => (props.selected ? "#10898f" : "#888")};
  }
`;

const FormWrapper7thScreen = styled.div`
  margin: 0 auto;
  width: 100%;
`;

const SelectionButton7thScreen = styled.button`
  flex: 1 1 140%;
  max-width: 19.5%;
  min-width: 19.5%;
  padding: 10px;
  text-align: center;

  border: 1px solid ${(props) => (props.selected ? "#C72C88" : "#ccc")};
  border-radius: 10px;
  background: ${(props) =>
    props.selected ? "RGBA(199, 44, 136, 0.2)" : "white"};
  color: ${(props) => (props.selected ? "black" : "#333")};
  cursor: pointer;

  &:hover {
    border-color: ${(props) => (props.selected ? "#10898f" : "#888")};
  }
`;

const FormWrapper8thScreen = styled.div`
  margin: 0 auto;
  width: 100%;
`;

const SelectionButton8thScreen = styled.button`
  flex: 1 1 140%;
  max-width: 19.5%;
  min-width: 19.5%;
  padding: 10px;
  text-align: center;

  border: 1px solid ${(props) => (props.selected ? "#C72C88" : "#ccc")};
  border-radius: 10px;
  background: ${(props) =>
    props.selected ? "RGBA(199, 44, 136, 0.2)" : "white"};
  color: ${(props) => (props.selected ? "black" : "#333")};
  cursor: pointer;

  &:hover {
    border-color: ${(props) => (props.selected ? "#10898f" : "#888")};
  }
`;

const FormWrapper9thScreen = styled.div`
  margin: 0 auto;
  width: 100%;
`;

const FirmDiv = styled.div`
  margin-top: 13vh;
`;

const FirmInput = styled.input`
  width: 35vw;
  height: 6vh;
  border-radius: 6px;
  border: 1px solid #ccc;
  &:focus {
    outline: none; // Remove default focus outline
    border: 1px solid #ccc; // Maintain the same border color when focused
    box-shadow: none; // Remove any default focus shadow
  }
`;

const InformationPopup = ({ closePopup }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedUser, setSelectedUser] = useState('')
  const[selectedCompany, setSelectedCompany] = useState('')
  const[ selectedFeatures, setSelectedFeatures] = useState('')
  const[findUs, setFindUs] = useState('');
  const [team1Mail, setTeam1Mail] = useState('')
  const [team2Mail, setTeam2Mail] = useState('')
  const [team3Mail, setTeam3Mail] = useState('')
  const [team4Mail, setTeam4Mail] = useState('')
  const totalSteps = 9;
  const progress = (currentStep / totalSteps) * 100;
  const [companyName, setCompanyName] = useState("");
  const [isNextButtonEnabled, setIsNextButtonEnabled] = useState(false);
  const [checkboxes, setCheckboxes] = useState({
    checkbox1: true,
  });

  const [industry, setIndustry] = useState("");
  const [isIndustryDropdownOpen, setIsIndustryDropdownOpen] = useState(false);
  const [isTermsChecked, setIsTermsChecked] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState([]);
  // Add a new state to track selected tools
  const [selectedTools, setSelectedTools] = useState([]);

  const industryOptions = ["Option 1", "Option 2", "Option 3"];

  // Modify the handleToolSelection method
  const handleToolSelection = (tool) => {
    // Create a copy of current selected tools
    const updatedTools = [...selectedTools];

    // Check if the tool is already selected
    const existingIndex = updatedTools.indexOf(tool);

    if (existingIndex !== -1) {
      // If already selected, remove it
      updatedTools.splice(existingIndex, 1);
    } else {
      // If not selected, add it
      updatedTools.push(tool);
    }

    // Update selected tools
    setSelectedTools(updatedTools);

    // Enable next button if at least one tool is selected
    setIsNextButtonEnabled(updatedTools.length > 0);
  };
  // Modify the handleToolSelection method
  const handleFeatureSelection = (tool) => {
    // Create a copy of current selected tools
    const updatedTools = [...selectedFeatures];

    // Check if the tool is already selected
    const existingIndex = updatedTools.indexOf(tool);

    if (existingIndex !== -1) {
      // If already selected, remove it
      updatedTools.splice(existingIndex, 1);
    } else {
      // If not selected, add it
      updatedTools.push(tool);
    }

    // Update selected tools
    setSelectedFeatures(updatedTools);

    // Enable next button if at least one tool is selected
    setIsNextButtonEnabled(updatedTools.length > 0);
  };
  // console.log('Selected Size',selectedSize)
  // console.log('Selected User', selectedUser)
  // console.log('Industry', industry)
  // console.log('Selected Company', selectedCompany)
  // console.log('Selected Interest',selectedInterests)
  // console.log('Selected Tool', selectedTools)
  // console.log('Find Us', findUs)
  // console.log('Selected feature', selectedFeatures)
  // console.log('Company Name', companyName)
  // console.log('Team 1 Mail', team1Mail)
  // console.log('Team 2 Mail', team2Mail)
  // console.log('Team 3 Mail', team3Mail)
  // console.log('Team 4 Mail', team4Mail)
  const handleInterestSelection = (interest) => {
    // Create a copy of current selected interests
    const updatedInterests = [...selectedInterests];

    // Check if the interest is already selected
    const existingIndex = updatedInterests.indexOf(interest);

    if (existingIndex !== -1) {
      // If already selected, remove it
      updatedInterests.splice(existingIndex, 1);
    } else {
      // If not selected and under 6 buttons, add it
      if (updatedInterests.length < 6) {
        updatedInterests.push(interest);
      } else {
        // Optional: Show a warning that max selection is reached
        alert("You can select a maximum of 6 interests");
        return;
      }
    }

    // Update selected interests
    setSelectedInterests(updatedInterests);

    // Enable next button only if at least 3 interests are selected
    setIsNextButtonEnabled(updatedInterests.length >= 3);
  };

  const handleCheckboxChange = (event) => {
    const isChecked = event.target.checked;
    setIsTermsChecked(isChecked);

    // Update next button enabled state based on all conditions
    setIsNextButtonEnabled(
      companyName.trim() !== "" &&
        industry !== "" &&
        selectedSize !== null &&
        isChecked
    );
  };

  const handleIndustrySelect = (selectedIndustry) => {
    setIndustry(selectedIndustry);
    setIsIndustryDropdownOpen(false);
  };

  const handleNext = () => {
    if (
      (currentStep === 2 && !selectedSize) ||
      (currentStep === 3 && !selectedSize) ||
      (currentStep === 4 && selectedInterests.length < 3) ||
      (currentStep === 6 && !selectedSize)
    ) {
      return; // Do nothing if no selection is made or minimum selections not met
    }

    if (currentStep < totalSteps) {
      // When moving from first or second step
      if (
        currentStep === 1 ||
        currentStep === 2 ||
        currentStep === 3 ||
        currentStep === 6
      ) {
        setIsNextButtonEnabled(false);
      }

      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = async () => {
    closePopup();
    setCompanyName('');
    let userId = localStorage.getItem('senderId');
  
    const postData = {
      mode: selectedCompany,
      companyName,
      industry,
      companySize: selectedSize,
      setupType: selectedUser,
      interest: selectedInterests,
    };
  
    console.log("Data being sent to the API:", postData);
  
    try {
      let response = await axios.put(`https://dev-backend.centrixhub.ai/api/users/${userId}`, postData);
      if(response.data.status === "success"){
        console.log("Response from API:", response.data);
      }
    } catch (err) {
      console.error("Error Message:", err);
    }
  };
  const renderContent = () => {
    if (currentStep === 1) {
      return (
        <FormWrapper>
          <h3>Welcome [User First Last Name]!</h3>
          <InputParentWrapper>
            <CompanyinputWrapper>
              <Label>Company Name</Label>
              <CompanyInput
                type="text"
                value={companyName}
                onChange={(e) => {
                  setCompanyName(e.target.value);
                  // Update next button enabled state based on all three conditions
                  setIsNextButtonEnabled(
                    e.target.value.trim() !== "" &&
                      industry !== "" &&
                      selectedSize !== null &&
                      isTermsChecked
                  );
                }}
              />
            </CompanyinputWrapper>

            <CompanyIndustryWrapper>
              <Label>Industry</Label>
              <IndustryInput
                type="text"
                value={industry}
                onClick={() =>
                  setIsIndustryDropdownOpen(!isIndustryDropdownOpen)
                }
              ></IndustryInput>

              <DropdownIconWrapper
                onClick={() =>
                  setIsIndustryDropdownOpen(!isIndustryDropdownOpen)
                }
              >
                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DropdownIcon.svg" alt="Dropdown" />
              </DropdownIconWrapper>

              {isIndustryDropdownOpen && (
                <DropdownMenu>
                  {industryOptions.map((option) => (
                    <DropdownOption
                      key={option}
                      onClick={() => {
                        handleIndustrySelect(option);
                        // Update next button enabled state when industry is selected
                        setIsNextButtonEnabled(
                          companyName.trim() !== "" &&
                            selectedSize !== null &&
                            option !== "" &&
                            isTermsChecked
                        );
                      }}
                    >
                      {option}
                    </DropdownOption>
                  ))}
                </DropdownMenu>
              )}
            </CompanyIndustryWrapper>
          </InputParentWrapper>

          <Parentlabel>
            <Label>Company Size</Label>
            <SelectionContainer
              style={{ display: "flex", flexDirection: "row" }}
            >
              <SelectionRow>
                <SelectionButton
                  selected={selectedSize === "1-10"}
                  onClick={() => {
                    setSelectedSize("1-10");
                    // Update next button enabled state
                    setIsNextButtonEnabled(
                      companyName.trim() !== "" &&
                        isTermsChecked &&
                        industry !== "" &&
                        true
                    );
                  }}
                >
                  1-10
                </SelectionButton>
                <SelectionButton
                  selected={selectedSize === "11-50"}
                  onClick={() => {
                    setSelectedSize("11-50");
                    // Update next button enabled state
                    setIsNextButtonEnabled(
                      companyName.trim() !== "" &&
                        isTermsChecked &&
                        industry !== "" &&
                        true
                    );
                  }}
                >
                  11-50
                </SelectionButton>
                <SelectionButton
                  selected={selectedSize === "51-100"}
                  onClick={() => {
                    setSelectedSize("51-100");
                    // Update next button enabled state
                    setIsNextButtonEnabled(
                      companyName.trim() !== "" &&
                        isTermsChecked &&
                        industry !== "" &&
                        true
                    );
                  }}
                >
                  51-100
                </SelectionButton>
              </SelectionRow>
              <SelectionRow>
                <SelectionButton
                  selected={selectedSize === "101-200"}
                  onClick={() => {
                    setSelectedSize("101-200");
                    // Update next button enabled state
                    setIsNextButtonEnabled(
                      companyName.trim() !== "" &&
                        isTermsChecked &&
                        industry !== "" &&
                        true
                    );
                  }}
                >
                  101-200
                </SelectionButton>
                <SelectionButton
                  selected={selectedSize === "200+"}
                  onClick={() => {
                    setSelectedSize("200+");
                    // Update next button enabled state
                    setIsNextButtonEnabled(
                      companyName.trim() !== "" &&
                        isTermsChecked &&
                        industry !== "" &&
                        true
                    );
                  }}
                >
                  200+
                </SelectionButton>
              </SelectionRow>
            </SelectionContainer>
          </Parentlabel>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginLeft: "-23vh",
            }}
          >
            <Checkbox
              name="checkbox1"
              checked={isTermsChecked}
              onChange={handleCheckboxChange}
              style={{ border: "1px", borderColor: "#D8D8D8" }}
            />
            <span
              style={{
                color: "#D8D8D8",
                fontFamily: "Roboto",
                fontSize: "10px",
                opacity: "0.9",
              }}
            >
              I agree to{" "}
            </span>
            <span
              style={{
                color: "#D8D8D8",
                fontFamily: "Roboto",
                fontSize: "10px",
                opacity: "0.9",
              }}
            >
              <Link
                href="/terms"
                style={{
                  color: "#10898f",
                  textDecoration: "none",
                  fontSize: "10px",
                }}
                target="_blank"
              >
                Terms of Service
              </Link>{" "}
              <span style={{ opacity: "0.9", fontSize: "12px" }}>and</span>{" "}
              <Link
                href="/privacy"
                style={{
                  color: "#10898f",
                  textDecoration: "none",
                  fontSize: "11px",
                }}
                target="_blank"
              >
                Privacy Policy
              </Link>
              .
            </span>
          </div>
        </FormWrapper>
      );
    } else if (currentStep === 2) {
      return (
        <FormWrapper2ndScreen>
          <h3
            style={{
              fontFamily: "Roboto",
              fontWeight: "500",
              fontSize: "40px",
              width: "774px",
              height: "109px",

              position: "Relative",
              left: "13vh",
              top: "-8vh",
            }}
          >
            How would you like to set up <br /> your profile?
          </h3>

          <SelectionContainer style={{ position: "relative", top: "-8vh" }}>
            {/* CHANGE: First row now contains 5 buttons instead of previous layout */}
            <SelectionRow>
              <SelectionButton2ndScreen
                selected={selectedUser === "Individual User"}
                onClick={() => {
                  setSelectedUser("Individual User");
                  setIsNextButtonEnabled(true);
                }}
              >
                Individual User
              </SelectionButton2ndScreen>
              <SelectionButton2ndScreen
                selected={selectedUser === "Team/Group"}
                onClick={() => {
                  setSelectedUser("Team/Group");
                  setIsNextButtonEnabled(true);
                }}
              >
                Team/Group
              </SelectionButton2ndScreen>
              <SelectionButton2ndScreen
                selected={selectedUser === "Business/Organization"}
                onClick={() => {
                  setSelectedUser("Business/Organization");
                  setIsNextButtonEnabled(true);
                }}
              >
                Business/Organization
              </SelectionButton2ndScreen>
              <SelectionButton2ndScreen
                selected={selectedUser === "Administrator"}
                onClick={() => {
                  setSelectedUser("Administrator");
                  setIsNextButtonEnabled(true);
                }}
              >
                Administrator
              </SelectionButton2ndScreen>
              <SelectionButton2ndScreen
                selected={selectedUser === "Manager"}
                onClick={() => {
                  setSelectedUser("Manager");
                  setIsNextButtonEnabled(true);
                }}
              >
                Manager
              </SelectionButton2ndScreen>
            </SelectionRow>

            {/* CHANGE: Second row now contains 5 buttons */}
            <SelectionRow>
              <SelectionButton2ndScreen
                selected={selectedUser === "Client/Customer"}
                onClick={() => {
                  setSelectedUser("Client/Customer");
                  setIsNextButtonEnabled(true);
                }}
              >
                Client/Customer
              </SelectionButton2ndScreen>
              <SelectionButton2ndScreen
                selected={selectedUser === "Freelancer/Contractor"}
                onClick={() => {
                  setSelectedUser("Freelancer/Contractor");
                  setIsNextButtonEnabled(true);
                }}
              >
                Freelancer/Contractor
              </SelectionButton2ndScreen>
              <SelectionButton2ndScreen
                selected={selectedUser === "Partner"}
                onClick={() => {
                  setSelectedUser("Partner");
                  setIsNextButtonEnabled(true);
                }}
              >
                Partner
              </SelectionButton2ndScreen>
              <SelectionButton2ndScreen
                selected={selectedUser === "Developer"}
                onClick={() => {
                  setSelectedUser("Developer");
                  setIsNextButtonEnabled(true);
                }}
              >
                Developer
              </SelectionButton2ndScreen>
              <SelectionButton2ndScreen
                selected={selectedUser === "Support"}
                onClick={() => {
                  setSelectedUser("Support");
                  setIsNextButtonEnabled(true);
                }}
              >
                Support
              </SelectionButton2ndScreen>
            </SelectionRow>

            {/* CHANGE: Third row now contains 3 buttons */}
            <SelectionRow style={{ position: "Relative", left: "-26vh" }}>
              <SelectionButton2ndScreen
                selected={selectedUser === "Admin Assistant"}
                onClick={() => {
                  setSelectedUser("Admin Assistant");
                  setIsNextButtonEnabled(true);
                }}
              >
                Admin Assistant
              </SelectionButton2ndScreen>
              <SelectionButton2ndScreen
                selected={selectedUser === "Student/Learner"}
                onClick={() => {
                  setSelectedUser("Student/Learner");
                  setIsNextButtonEnabled(true);
                }}
              >
                Student/Learner
              </SelectionButton2ndScreen>
              <SelectionButton2ndScreen
                selected={selectedUser === "Investor"}
                onClick={() => {
                  setSelectedUser("Investor");
                  setIsNextButtonEnabled(true);
                }}
              >
                Investor
              </SelectionButton2ndScreen>
            </SelectionRow>
          </SelectionContainer>
          <div
            style={{
              position: "absolute",
              bottom: "3vh", // Adjust as needed
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <NavigationButton
              style={{
                position: "relative",
                left: "15vh",
              }}
              onClick={handleBack}
            >
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PreviousArrowIcon.svg" alt="Previous" />
              Back
            </NavigationButton>
            <NavigationButton
              style={{
                position: "relative",
                left: "-15vh",
                Color: selectedUser ? "#10898f" : "#CCCCCC",
                color: selectedUser ? "#10898f" : "#666666",
                cursor: selectedUser ? "pointer" : "not-allowed",
                border: "none",
              }}
              onClick={handleNext}
              disabled={!selectedUser}
            >
              Next
              <MdKeyboardArrowRight />
            </NavigationButton>
          </div>
        </FormWrapper2ndScreen>
      );
    } else if (currentStep === 3) {
      return (
        <FormWrapper3rdScreen>
          <h3
            style={{
              fontFamily: "Roboto",
              fontWeight: "500",
              height: "8vh",
              width: "774px",
              fontSize: "30px",
              position: "relative",
              top: "-18vh",
              left: "9vh",
            }}
          >
            Establish a demo company.
          </h3>

          <Accountprofilediv>
            <Accountpara>Fill out your account profile details...</Accountpara>
          </Accountprofilediv>

          <Whatbringsdiv>
            <Whatbringspara>What brings you here today?</Whatbringspara>
          </Whatbringsdiv>

          <SelectionContainer
            style={{
              display: "flex",
              flexDirection: "row",
              position: "relative",
              top: "-13vh",
              left: "-25vh",
            }}
          >
            <SelectionButton3rdScreen
              selected={selectedCompany === "Work"}
              onClick={() => {
                setSelectedCompany("Work");
                setIsNextButtonEnabled(true);
              }}
            >
              Work
            </SelectionButton3rdScreen>

            <SelectionButton3rdScreen
              selected={selectedCompany === "Personal"}
              onClick={() => {
                setSelectedCompany("Personal");
                setIsNextButtonEnabled(true);
              }}
            >
              Personal
            </SelectionButton3rdScreen>

            <SelectionButton3rdScreen
              selected={selectedCompany === "School"}
              onClick={() => {
                setSelectedCompany("School");
                setIsNextButtonEnabled(true);
              }}
            >
              School
            </SelectionButton3rdScreen>

            <SelectionButton3rdScreen
              selected={selectedCompany === "Non-Profit"}
              onClick={() => {
                setSelectedCompany("Non-Profit");
                setIsNextButtonEnabled(true);
              }}
            >
              Non-Profit
            </SelectionButton3rdScreen>

            <SelectionRow></SelectionRow>
          </SelectionContainer>

          <div
            style={{
              position: "absolute",
              bottom: "3vh",
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <NavigationButton
              style={{
                position: "relative",
                left: "15vh",
              }}
              onClick={handleBack}
            >
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PreviousArrowIcon.svg" alt="Previous" />
              Back
            </NavigationButton>

            <NavigationButton
              style={{
                position: "relative",
                left: "-15vh",
                Color: selectedCompany ? "#10898f" : "#CCCCCC",
                color: selectedCompany ? "#10898f" : "#666666",
                cursor: selectedCompany ? "pointer" : "not-allowed",
              }}
              onClick={handleNext}
              disabled={!selectedCompany}
            >
              Next
              <MdKeyboardArrowRight />
            </NavigationButton>
          </div>
        </FormWrapper3rdScreen>
      );
    } else if (currentStep === 4) {
      return (
        <FormWrapper4thScreen>
          <div
            style={{
              marginTop: "12vh",
            }}
          >
            <h3
              style={{
                fontFamily: "Roboto",
                fontWeight: "500",
                height: "8vh",
                width: "774px",
                fontSize: "35px",
                position: "relative",
                top: "-13vh",
                left: "9vh",
              }}
            >
              Fields of Interest
            </h3>

            <FieldsPara>
              This will assist us in customizing the initial setup of your
              company
            </FieldsPara>
          </div>

          <div
            style={{
              marginTop: "3vh",
            }}
          >
            <FieldsMinMaxdiv>
              <FieldsMinMaxPara>Select minimum 3, maximum 6.</FieldsMinMaxPara>
            </FieldsMinMaxdiv>

            <SelectionContainer
              style={{
                display: "flex",
                flexDirection: "column",
                position: "relative",
                top: "-15vh",
                left: "-29vh",
              }}
            >
              <SelectionRow
                style={{
                  position: "relative",
                  right: "-13vh",
                  gap: "3vh",
                }}
              >
                <SelectionButton4thScreen
                  selected={selectedInterests.includes("Project Management")}
                  onClick={() => handleInterestSelection("Project Management")}
                >
                  Project Management
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  selected={selectedInterests.includes("Sales")}
                  onClick={() => handleInterestSelection("Sales")}
                >
                  Sales
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  selected={selectedInterests.includes("Marketing")}
                  onClick={() => handleInterestSelection("Marketing")}
                >
                  Marketing
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  selected={selectedInterests.includes("Product Management")}
                  onClick={() => handleInterestSelection("Product Management")}
                >
                  Product Management
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  selected={selectedInterests.includes("Software Development")}
                  onClick={() =>
                    handleInterestSelection("Software Development")
                  }
                >
                  Software Development
                </SelectionButton4thScreen>
              </SelectionRow>

              <SelectionRow
                style={{
                  justifyContent: "left",
                  gap: "19vh",
                }}
              >
                <SelectionButton4thScreen
                  style={{
                    position: "relative",
                    left: "-2.5vh",
                  }}
                  selected={selectedInterests.includes("Customer Success")}
                  onClick={() => handleInterestSelection("Customer Success")}
                >
                  Customer Success
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  style={{
                    position: "relative",
                    left: "-18vh",
                  }}
                  selected={selectedInterests.includes("Creative Design")}
                  onClick={() => handleInterestSelection("Creative Design")}
                >
                  Creative Design
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  style={{
                    position: "relative",
                    left: "-33.5vh",
                  }}
                  selected={selectedInterests.includes("HR & Recruiting")}
                  onClick={() => handleInterestSelection("HR & Recruiting")}
                >
                  HR & Recruiting
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  style={{
                    position: "relative",
                    left: "-49.5vh",
                  }}
                  selected={selectedInterests.includes("Event Planning")}
                  onClick={() => handleInterestSelection("Event Planning")}
                >
                  Event Planning
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  style={{
                    position: "relative",
                    left: "-65.5vh",
                  }}
                  selected={selectedInterests.includes("Business Operations")}
                  onClick={() => handleInterestSelection("Business Operations")}
                >
                  Business Operations
                </SelectionButton4thScreen>
              </SelectionRow>

              <SelectionRow
                style={{
                  display: "flex",
                  justifyContent: "flex-start",
                  position: "relative",
                  left: "-2.5vh",
                }}
              >
                <SelectionButton4thScreen
                  selected={selectedInterests.includes("Business Strategies")}
                  onClick={() => handleInterestSelection("Business Strategies")}
                >
                  Business Strategies
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  style={{
                    position: "relative",
                    left: "-1vh",
                  }}
                  selected={selectedInterests.includes("Finance & Accounting")}
                  onClick={() =>
                    handleInterestSelection("Finance & Accounting")
                  }
                >
                  Finance & Accounting
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  style={{
                    position: "relative",
                    left: "-2vh",
                  }}
                  selected={selectedInterests.includes("IT Service Management")}
                  onClick={() =>
                    handleInterestSelection("IT Service Management")
                  }
                >
                  IT Service Management
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  style={{
                    position: "relative",
                    left: "-3.6vh",
                  }}
                  selected={selectedInterests.includes("Professional Service")}
                  onClick={() =>
                    handleInterestSelection("Professional Service")
                  }
                >
                  Professional Service
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  style={{
                    position: "relative",
                    left: "-5.5vh",
                  }}
                  selected={selectedInterests.includes("GRC")}
                  onClick={() => handleInterestSelection("GRC")}
                >
                  GRC
                </SelectionButton4thScreen>
              </SelectionRow>

              <SelectionRow
                style={{
                  display: "flex",
                  justifyContent: "flex-start",
                  position: "relative",
                  left: "-2.5vh",
                  gap: "3.46vh",
                }}
              >
                <SelectionButton4thScreen
                  selected={selectedInterests.includes("Legal")}
                  onClick={() => handleInterestSelection("Legal")}
                >
                  Legal
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  selected={selectedInterests.includes("Non-profit")}
                  onClick={() => handleInterestSelection("Non-profit")}
                >
                  Non-profit
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  style={{
                    position: "relative",
                    right: "-0.5vh",
                  }}
                  selected={selectedInterests.includes("Personal Productivity")}
                  onClick={() =>
                    handleInterestSelection("Personal Productivity")
                  }
                >
                  Personal Productivity
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  selected={selectedInterests.includes("Banks / Credit Unions")}
                  onClick={() =>
                    handleInterestSelection("Banks / Credit Unions")
                  }
                >
                  Banks / Credit Unions
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  selected={selectedInterests.includes("BCP")}
                  onClick={() => handleInterestSelection("BCP")}
                >
                  BCP
                </SelectionButton4thScreen>
              </SelectionRow>

              <SelectionRow
                style={{
                  display: "flex",
                  justifyContent: "flex-start",
                  position: "relative",
                  left: "-2.5vh",
                  gap: "3.46vh",
                }}
              >
                <SelectionButton4thScreen
                  selected={selectedInterests.includes("Churches")}
                  onClick={() => handleInterestSelection("Churches")}
                >
                  Churches
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  selected={selectedInterests.includes("Clubs & Associates")}
                  onClick={() => handleInterestSelection("Clubs & Associates")}
                >
                  Clubs & Associates
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  style={{
                    position: "relative",
                    right: "-0.7vh",
                  }}
                  selected={selectedInterests.includes(
                    "Colleges & Universites"
                  )}
                  onClick={() =>
                    handleInterestSelection("Colleges & Universities")
                  }
                >
                  Colleges & Universities
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  selected={selectedInterests.includes("Construction")}
                  onClick={() => handleInterestSelection("Construction")}
                >
                  Construction
                </SelectionButton4thScreen>

                <SelectionButton4thScreen
                  selected={selectedInterests.includes("Facility Management")}
                  onClick={() => handleInterestSelection("Facility Management")}
                >
                  Facility Management
                </SelectionButton4thScreen>
              </SelectionRow>
            </SelectionContainer>
          </div>

          <div
            style={{
              position: "absolute",
              bottom: "3vh", // Adjust as needed
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <NavigationButton
              style={{
                position: "relative",
                left: "8vh",
                top: "3vh",
              }}
              onClick={handleBack}
            >
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PreviousArrowIcon.svg" alt="Previous" />
              Back
            </NavigationButton>
            <NavigationButton
              style={{
                position: "relative",
                left: "-8vh",
                top: "3vh",
                Color: selectedInterests.length >= 3 ? "#10898f" : "#CCCCCC",
                color: selectedInterests.length >= 3 ? "#10898f" : "#666666",
                cursor:
                  selectedInterests.length >= 3 ? "pointer" : "not-allowed",
                border: "none",
              }}
              onClick={handleNext}
              disabled={selectedInterests.length < 3}
            >
              Next
              <MdKeyboardArrowRight />
            </NavigationButton>
          </div>
        </FormWrapper4thScreen>
      );
    } else if (currentStep === 5) {
      return (
        <FormWrapper5thScreen>
          <h3
            style={{
              fontFamily: "Roboto",
              fontWeight: "500",
              fontSize: "33px",
              lineHeight: "46.88px",
              position: "relative",
              top: "-7vh",
            }}
          >
            Invite Team Members
          </h3>

          <InviteEmailDiv>
            <img
              style={{
                position: "relative",
                left: "-28vh",
              }}
              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Inviteicon.svg"
              alt="google"
            ></img>

            <span
              style={{
                position: "relative",
                left: "-27vh",
                top: "-1.25vh",
                fontFamily: "Roboto",
                fontWeight: "400",
                fontSize: "12px",
              }}
            >
              Invite via email
            </span>
          </InviteEmailDiv>

          <InviteInputDiv>
            <div>
              <InviteInfoBox
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  textAlign: "right",
                }}
              >
                Admin
                <RiArrowDropDownLine
                  style={{
                    width: "2.5vw",
                    height: "4.5vh",
                    position: "relative",
                    top: "1.0vh",
                    left: "0.5vh",
                  }}
                />
              </InviteInfoBox>

              <InviteInput
                style={{
                  marginLeft: "40vh",
                }}
                type="text"
                placeholder="example@gmail.com"
                value={team1Mail}
                onChange={(e)=> setTeam1Mail(e.target.value)}
              ></InviteInput>
            </div>

            <div
              style={{
                position: "relative",
                top: "-4vh",
              }}
            >
              <InviteInfoBox
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  textAlign: "right",
                }}
              >
                Admin
                <RiArrowDropDownLine
                  style={{
                    width: "2.5vw",
                    height: "4.5vh",
                    position: "relative",
                    top: "1vh",
                    left: "0.5vh",
                  }}
                />
              </InviteInfoBox>

              <InviteInput
                style={{
                  marginLeft: "40vh",
                }}
                type="text"
                placeholder="example@gmail.com" 
                value={team2Mail}
                onChange={(e)=> setTeam2Mail(e.target.value)}
              ></InviteInput>
            </div>

            <div
              style={{
                position: "relative",
                top: "-7vh",
              }}
            >
              <InviteInfoBox
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  textAlign: "right",
                }}
              >
                Admin
                <RiArrowDropDownLine
                  style={{
                    width: "2.5vw",
                    height: "4.5vh",
                    position: "relative",
                    top: "1vh",
                    left: "0.5vh",
                  }}
                />
              </InviteInfoBox>

              <InviteInput
                style={{
                  marginLeft: "40vh",
                }}
                type="text"
                placeholder="example@gmail.com"
                value={team3Mail}
                onChange={(e)=> setTeam3Mail(e.target.value)}
              ></InviteInput>
            </div>

            <div
              style={{
                position: "relative",
                top: "-11vh",
              }}
            >
              <InviteInfoBox
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  textAlign: "right",
                }}
              >
                Admin
                <RiArrowDropDownLine
                  style={{
                    width: "2.5vw",
                    height: "4.5vh",
                    position: "relative",
                    top: "1vh",
                    left: "0.5vh",
                  }}
                />
              </InviteInfoBox>

              <InviteInput
                style={{
                  marginLeft: "40vh",
                }}
                type="text"
                placeholder="example@gmail.com"
                value={team4Mail}
                onChange={(e)=> setTeam4Mail(e.target.value)}
              ></InviteInput>
            </div>
          </InviteInputDiv>

          <div
            style={{
              position: "absolute",
              bottom: "3vh", // Adjust as needed
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <NavigationButton
              style={{
                position: "relative",
                left: "8vh",
                top: "3vh",
              }}
              onClick={handleBack}
            >
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PreviousArrowIcon.svg" alt="Previous" />
              Back
            </NavigationButton>
            <NavigationButton
              style={{
                position: "relative",
                left: "-8vh",
                top: "3vh",
                Color: "#10898f",
                color: "#10898f",

                border: "none",
              }}
              onClick={handleNext}
            >
              Next
              <MdKeyboardArrowRight />
            </NavigationButton>
          </div>
        </FormWrapper5thScreen>
      );
    } else if (currentStep === 6) {
      return (
        <FormWrapper6thScreen>
          <h3
            style={{
              marginTop: "-3vh",
              fontSize: "28px",
            }}
          >
            How did you find about us?
          </h3>

          <SelectionContainer>
            <SelectionRow
              style={{
                display: "flex",
                justifyContent: "flex-start",
                gap: "2vh",
                marginTop: "5vh",
              }}
            >
              <SelectionButton6thScreen
                selected={findUs === "Blog Post / Article"}
                onClick={() => {
                  setFindUs("Blog Post / Article");
                  setIsNextButtonEnabled(true);
                }}
              >
                Blog Post / Article
              </SelectionButton6thScreen>
              <SelectionButton6thScreen
                selected={findUs === "Consultant"}
                onClick={() => {
                  setFindUs("Consultant");
                  setIsNextButtonEnabled(true);
                }}
              >
                Consultant
              </SelectionButton6thScreen>
              <SelectionButton6thScreen
                selected={findUs === "Event / Conference"}
                onClick={() => {
                  setFindUs("Event / Conference");
                  setIsNextButtonEnabled(true);
                }}
              >
                Event / Conference
              </SelectionButton6thScreen>
              <SelectionButton6thScreen
                selected={findUs === "Facebook"}
                onClick={() => {
                  setFindUs("Facebook");
                  setIsNextButtonEnabled(true);
                }}
              >
                Facebook
              </SelectionButton6thScreen>
              <SelectionButton6thScreen
                selected={findUs === "Software Development"}
                onClick={() => {
                  setFindUs("Software Development");
                  setIsNextButtonEnabled(true);
                }}
              >
                Software Development
              </SelectionButton6thScreen>
            </SelectionRow>

            <SelectionRow
              style={{
                display: "flex",
                justifyContent: "flex-start",
                gap: "2vh",
              }}
            >
              <SelectionButton6thScreen
                selected={findUs === "Friend / Collegue"}
                onClick={() => {
                  setFindUs("Friend / Collegue");
                  setIsNextButtonEnabled(true);
                }}
              >
                Friend / Collegue
              </SelectionButton6thScreen>
              <SelectionButton6thScreen
                selected={findUs === "Instagram"}
                onClick={() => {
                  setFindUs("Instagram");
                  setIsNextButtonEnabled(true);
                }}
              >
                Instagram
              </SelectionButton6thScreen>
              <SelectionButton6thScreen
                selected={findUs === "LinkedIn"}
                onClick={() => {
                  setFindUs("LinkedIn");
                  setIsNextButtonEnabled(true);
                }}
              >
                LinkedIn
              </SelectionButton6thScreen>
              <SelectionButton6thScreen
                style={{
                  fontSize: "12.5px",
                }}
                selected={findUs === "New Article/ Press Release"}
                onClick={() => {
                  setFindUs("New Article/ Press Release");
                  setIsNextButtonEnabled(true);
                }}
              >
                New Article/ Press Release
              </SelectionButton6thScreen>
              <SelectionButton6thScreen
                selected={findUs === "Partner Website"}
                onClick={() => {
                  setFindUs("Partner Website");
                  setIsNextButtonEnabled(true);
                }}
              >
                Partner Website
              </SelectionButton6thScreen>
            </SelectionRow>

            <SelectionRow
              style={{
                display: "flex",
                justifyContent: "flex-start",
                gap: "2vh",
              }}
            >
              <SelectionButton6thScreen
                selected={findUs === "Podcast / Webinar"}
                onClick={() => {
                  setFindUs("Podcast / Webinar");
                  setIsNextButtonEnabled(true);
                }}
              >
                Podcast / Webinar
              </SelectionButton6thScreen>
              <SelectionButton6thScreen
                selected={findUs === "Promotional Email"}
                onClick={() => {
                  setFindUs("Promotional Email");
                  setIsNextButtonEnabled(true);
                }}
              >
                Promotional Email
              </SelectionButton6thScreen>
              <SelectionButton6thScreen
                selected={findUs === "Search Engine"}
                onClick={() => {
                  setFindUs("Search Engine");
                  setIsNextButtonEnabled(true);
                }}
              >
                Search Engine
              </SelectionButton6thScreen>
              <SelectionButton6thScreen
                selected={findUs === "Software Review Site"}
                onClick={() => {
                  setFindUs("Software Review Site");
                  setIsNextButtonEnabled(true);
                }}
              >
                Software Review Site
              </SelectionButton6thScreen>
              <SelectionButton6thScreen
                selected={findUs === "Twitter"}
                onClick={() => {
                  setFindUs("Twitter");
                  setIsNextButtonEnabled(true);
                }}
              >
                Twitter
              </SelectionButton6thScreen>
            </SelectionRow>

            <SelectionRow
              style={{
                display: "flex",
                justifyContent: "flex-start",
                gap: "2vh",
              }}
            >
              <SelectionButton6thScreen
                selected={findUs === "Youtube"}
                onClick={() => {
                  setFindUs("Youtube");
                  setIsNextButtonEnabled(true);
                }}
              >
                Youtube
              </SelectionButton6thScreen>
              <SelectionButton6thScreen
                selected={findUs === "Other"}
                onClick={() => {
                  setFindUs("Other");
                  setIsNextButtonEnabled(true);
                }}
              >
                Other
              </SelectionButton6thScreen>
            </SelectionRow>
          </SelectionContainer>

          <div
            style={{
              position: "absolute",
              bottom: "3vh",
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <NavigationButton
              style={{
                position: "relative",
                left: "15vh",
              }}
              onClick={handleBack}
            >
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PreviousArrowIcon.svg" alt="Previous" />
              Back
            </NavigationButton>

            <NavigationButton
              style={{
                position: "relative",
                left: "-15vh",
                Color: findUs ? "#10898f" : "#CCCCCC",
                color: findUs ? "#10898f" : "#666666",
                cursor: findUs ? "pointer" : "not-allowed",
              }}
              onClick={handleNext}
              disabled={!findUs}
            >
              Next
              <MdKeyboardArrowRight></MdKeyboardArrowRight>
            </NavigationButton>
          </div>
        </FormWrapper6thScreen>
      );
    } else if (currentStep === 7) {
      return (
        <FormWrapper7thScreen>
          <h3
            style={{
              fontSize: "30px",
              fontFamily: "Roboto",
              fontWeight: "500",
              lineHeight: "46.88px",
              marginTop: "-1vh",
            }}
          >
            Are you using any of these tools?
          </h3>

          <SelectionContainer>
            <SelectionRow
              style={{
                display: "flex",
                justifyContent: "flex-start",
                position: "relative",
                left: "-2.5vh",
                gap: "2vh",
                marginTop: "6vh",
              }}
            >
              <SelectionButton7thScreen
                selected={selectedTools.includes("Monday")}
                onClick={() => handleToolSelection("Monday")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Monday-icon.svg"
                  alt="google"
                ></img>
                Monday
              </SelectionButton7thScreen>
              <SelectionButton7thScreen
                selected={selectedTools.includes("Jira")}
                onClick={() => handleToolSelection("Jira")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Jira-icon.svg"
                  alt="google"
                ></img>
                Jira
              </SelectionButton7thScreen>
              <SelectionButton7thScreen
                selected={selectedTools.includes("Figma")}
                onClick={() => handleToolSelection("Figma")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Figma-icon.svg"
                  alt="google"
                ></img>
                Figma
              </SelectionButton7thScreen>
              <SelectionButton7thScreen
                selected={selectedTools.includes("Basecamp")}
                onClick={() => handleToolSelection("Basecamp")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Basecamp-icon.svg"
                  alt="google"
                ></img>
                Basecamp
              </SelectionButton7thScreen>
              <SelectionButton7thScreen
                selected={selectedTools.includes("Wrike")}
                onClick={() => handleToolSelection("Wrike")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Wrike-icon.svg"
                  alt="google"
                ></img>
                Wrike
              </SelectionButton7thScreen>
            </SelectionRow>

            <SelectionRow
              style={{
                display: "flex",
                justifyContent: "flex-start",
                position: "relative",
                left: "-2.5vh",
                gap: "2vh",
              }}
            >
              <SelectionButton7thScreen
                selected={selectedTools.includes("G Drive")}
                onClick={() => handleToolSelection("G Drive")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Gdrive-icon.svg"
                  alt="google"
                ></img>
                G Drive
              </SelectionButton7thScreen>
              <SelectionButton7thScreen
                selected={selectedTools.includes("Trello")}
                onClick={() => handleToolSelection("Trello")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Trello-icon.svg"
                  alt="google"
                ></img>
                Trello
              </SelectionButton7thScreen>
              <SelectionButton7thScreen
                selected={selectedTools.includes("Todoist")}
                onClick={() => handleToolSelection("Todoist")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Todoist-icon.svg"
                  alt="google"
                ></img>
                Todoist
              </SelectionButton7thScreen>
              <SelectionButton7thScreen
                selected={selectedTools.includes("Confluence")}
                onClick={() => handleToolSelection("Confluence")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Confluence-icon.svg"
                  alt="google"
                ></img>
                Confluence
              </SelectionButton7thScreen>
              <SelectionButton7thScreen
                selected={selectedTools.includes("GitHub")}
                onClick={() => handleToolSelection("GitHub")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/GitHub-icon.svg"
                  alt="google"
                ></img>
                GitHub
              </SelectionButton7thScreen>
            </SelectionRow>

            <SelectionRow
              style={{
                display: "flex",
                justifyContent: "flex-start",
                position: "relative",
                left: "-2.5vh",
                gap: "2vh",
              }}
            >
              <SelectionButton7thScreen
                selected={selectedTools.includes("Excel & CSV")}
                onClick={() => handleToolSelection("Excel & CSV")}
              >
                <img
                  style={{ position: "relative", left: "-4vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Excel-icon.svg"
                  alt="google"
                ></img>
                Excel & CSV
              </SelectionButton7thScreen>
              <SelectionButton7thScreen
                selected={selectedTools.includes("Salesforce")}
                onClick={() => handleToolSelection("Salesforce")}
              >
                <img
                  style={{ position: "relative", left: "-4vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Salesforce-icon.svg"
                  alt="google"
                ></img>
                Salesforce
              </SelectionButton7thScreen>
              <SelectionButton7thScreen
                selected={selectedTools.includes("Notion")}
                onClick={() => handleToolSelection("Notion")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Notion-icon.svg"
                  alt="google"
                ></img>
                Notion
              </SelectionButton7thScreen>
              <SelectionButton7thScreen
                selected={selectedTools.includes("Zoom")}
                onClick={() => handleToolSelection("Zoom")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Zoom-icon.svg"
                  alt="google"
                ></img>
                Zoom
              </SelectionButton7thScreen>
              <SelectionButton7thScreen
                selected={selectedTools.includes("Slack")}
                onClick={() => handleToolSelection("Slack")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Slack-icon.svg"
                  alt="google"
                ></img>
                Slack
              </SelectionButton7thScreen>
            </SelectionRow>

            <SelectionRow
              style={{
                display: "flex",
                justifyContent: "flex-start",
                position: "relative",
                left: "-2.5vh",
                gap: "2vh",
              }}
            >
              {" "}
              <SelectionButton7thScreen
                selected={selectedTools.includes("MS Teams")}
                onClick={() => handleToolSelection("MS Teams")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/MSTeams-icon.svg"
                  alt="google"
                ></img>
                MS Teams
              </SelectionButton7thScreen>
              <SelectionButton7thScreen
                selected={selectedTools.includes("Asana")}
                onClick={() => handleToolSelection("Asana")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Asana-icon.svg"
                  alt="google"
                ></img>
                Asana
              </SelectionButton7thScreen>
              <SelectionButton7thScreen
                selected={selectedTools.includes("Dropbox")}
                onClick={() => handleToolSelection("Dropbox")}
              >
                <img
                  style={{ position: "relative", left: "-6vh", top: "1vh" }}
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Dropbox-icon.svg"
                  alt="google"
                ></img>
                Dropbox
              </SelectionButton7thScreen>
            </SelectionRow>
          </SelectionContainer>
        </FormWrapper7thScreen>
      );
    } else if (currentStep === 8) {
      return (
        <FormWrapper8thScreen>
          <h3
            style={{
              fontSize: "28px",
              fontFamily: "Roboto",
              fontWeight: "500",
              marginTop: "-4vh",
            }}
          >
            What features do you want to try?
          </h3>

          <SelectionContainer>
            <SelectionRow
              style={{
                display: "flex",
                justifyContent: "flex-start",
                position: "relative",
                left: "-2.5vh",
                gap: "2vh",
              }}
            >
              {" "}
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Docs & Wikis")}
                onClick={() => handleFeatureSelection("Docs & Wikis")}
              >
                Docs & Wikis
              </SelectionButton8thScreen>
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("White Boards")}
                onClick={() => handleFeatureSelection("White Boards")}
              >
                White Boards
              </SelectionButton8thScreen>
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Ask AI")}
                onClick={() => handleFeatureSelection("Ask AI")}
              >
                Ask AI
              </SelectionButton8thScreen>
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Dashboards")}
                onClick={() => handleFeatureSelection("Dashboards")}
              >
                Dashboards
              </SelectionButton8thScreen>
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Automations")}
                onClick={() => handleFeatureSelection("Automations")}
              >
                Automations
              </SelectionButton8thScreen>
            </SelectionRow>

            <SelectionRow
              style={{
                display: "flex",
                justifyContent: "flex-start",
                position: "relative",
                left: "-2.5vh",
                gap: "2vh",
              }}
            >
              {" "}
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Boards & Kanban")}
                onClick={() => handleFeatureSelection("Boards & Kanban")}
              >
                Boards & Kanban
              </SelectionButton8thScreen>
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Time Tracking")}
                onClick={() => handleFeatureSelection("Time Tracking")}
              >
                Time Tracking
              </SelectionButton8thScreen>
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Tasks & Projects")}
                onClick={() => handleFeatureSelection("Tasks & Projects")}
              >
                Tasks & Projects{" "}
              </SelectionButton8thScreen>
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Goals & OKRs")}
                onClick={() => handleFeatureSelection("Goals & OKRs")}
              >
                Goals & OKRs
              </SelectionButton8thScreen>
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Scheduling")}
                onClick={() => handleFeatureSelection("Scheduling")}
              >
                Scheduling
              </SelectionButton8thScreen>
            </SelectionRow>

            <SelectionRow
              style={{
                display: "flex",
                justifyContent: "flex-start",
                position: "relative",
                left: "-2.5vh",
                gap: "2vh",
              }}
            >
              {" "}
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Chat")}
                onClick={() => handleFeatureSelection("Chat")}
              >
                Chat
              </SelectionButton8thScreen>
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Calender")}
                onClick={() => handleFeatureSelection("Calender")}
              >
                Calender
              </SelectionButton8thScreen>
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Forms")}
                onClick={() => handleFeatureSelection("Forms")}
              >
                Forms
              </SelectionButton8thScreen>
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Work Load")}
                onClick={() => handleFeatureSelection("Work Load")}
              >
                Work Load
              </SelectionButton8thScreen>
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Gantt Charts")}
                onClick={() => handleFeatureSelection("Gantt Charts")}
              >
                Gantt Charts
              </SelectionButton8thScreen>
            </SelectionRow>

            <SelectionRow
              style={{
                display: "flex",
                justifyContent: "flex-start",
                position: "relative",
                left: "-2.5vh",
                gap: "2vh",
              }}
            >
              {" "}
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Clips")}
                onClick={() => handleFeatureSelection("Clips")}
              >
                Clips
              </SelectionButton8thScreen>
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("Sprints")}
                onClick={() => handleFeatureSelection("Sprints")}
              >
                Sprints
              </SelectionButton8thScreen>
              <SelectionButton8thScreen
                selected={selectedFeatures.includes("CRM")}
                onClick={() => handleFeatureSelection("CRM")}
              >
                CRM
              </SelectionButton8thScreen>
            </SelectionRow>
          </SelectionContainer>
        </FormWrapper8thScreen>
      );
    } else if (currentStep === 9) {
      return (
        <FormWrapper9thScreen>
          <h3
            style={{
              fontSize: "28px",
              fontFamily: "Roboto",
              fontWeight: "500",
              marginTop: "-25vh",
            }}
          >
            What name would you like to give your company?
          </h3>

          <FirmDiv>
            <FirmInput type="text" value={companyName} onChange={(e)=>setCompanyName(e.target.value)}></FirmInput>
          </FirmDiv>

          <span
            style={{
              color: "#d8d8d8",
              fontWeight: "400",
              fontSize: "11px",
              fontFamily: "Roboto",
              marginLeft: "-38vh",
              marginTop: "7vh",
            }}
          >
            Consider the name of your firm or workspace.
          </span>
        </FormWrapper9thScreen>
      );
    }
  };

  return (
    <ModalOverlay>
      <ModalContent>
        <ProgressBarContainer>
          <ProgressBar>
            <Progress progress={progress} />
          </ProgressBar>
        </ProgressBarContainer>
        <Header>
          <img
            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Centrix_Logo.svg"
            alt="Centrixhub Logo"
            style={{ height: "40px" }}
          />
        </Header>
        <ContentArea>{renderContent()}</ContentArea>

        {/* Modify the StepIndicatorRow rendering logic */}
        {currentStep !== 2 &&
          currentStep !== 3 &&
          currentStep !== 6 &&
          currentStep !== 5 && (
            <StepIndicatorRow>
              {currentStep > 1 ? (
                <NavigationButton onClick={handleBack}>
                  <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PreviousArrowIcon.svg" alt="Previous" />
                  Back
                </NavigationButton>
              ) : (
                <PlaceholderButton />
              )}

              {currentStep < totalSteps ? (
                currentStep === 1 && !isNextButtonEnabled ? (
                  <PlaceholderButton />
                ) : (
                  <NavigationButton
                    onClick={handleNext}
                    disabled={!isNextButtonEnabled && currentStep === 1}
                  >
                    Next
                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/NextArrowIcon.svg" alt="Next" />
                  </NavigationButton>
                )
              ) : (
                <NavigationButton onClick={handleFinish}>
                  Start
                </NavigationButton>
              )}
            </StepIndicatorRow>
          )}
      </ModalContent>
    </ModalOverlay>
  );
};

export default InformationPopup;
