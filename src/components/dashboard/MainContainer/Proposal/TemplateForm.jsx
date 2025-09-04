import { faArrowDown, faCaretDown, faClose, faUser, faUserPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState, useRef } from "react";
import { FaSearch } from "react-icons/fa";
import { Link } from 'react-router-dom'; // Add this import
import {
  SkipTxt,
  StyledButton,
  DocName,
  DocInput,
  TemplateTxt,
  ClosePopup,
  CustomRadio,
  TemplateCard,
  TemplatesRow,
  FileDrop,
  SearchInput,
  SearchWrapper,
  SearchRow,
  StepLabel,
  Step,
  StepRow,
  Title2,
  Title,
  Header3,
  PinkLine,
  Header2,
  Header,
  FormDiv,
  TryAgainButton
} from './ProposalStyles';
import axios from "axios";
import { toast } from "react-toastify";

const TemplateForm = ({ setShowForm }) => {
    const [selectedStep, setSelectedStep] = useState("Step 1"); // For conditional rendering
    const [checkedSteps, setCheckedSteps] = useState(["Step 1"]); // To track all checked steps
    const [uploadStatus, setUploadStatus] = useState('initial'); // 'initial', 'uploading', 'complete', 'error'
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [showInitialText, setShowInitialText] = useState(true);
    const fileInputRef = useRef(null);
    const [documentName, setDocumentName] = useState('');

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            handleFileSelect({ target: { files } });
        }
    };

    const handleFileSelect = (event) => {
        const files = event.target.files;
        if (files && files.length > 0) {
            setSelectedFiles([files[0]]);
            setUploadStatus('complete'); // Assume upload is complete for UI purposes
            setShowInitialText(false); // Hide initial text
        }
    };

    const triggerFileInput = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleRadioChange = (step) => {
        setSelectedStep(step);
        const stepIndex = parseInt(step.split(" ")[1]);
        const newCheckedSteps = Array.from({ length: stepIndex }, (_, i) => `Step ${i + 1}`);
        setCheckedSteps(newCheckedSteps);
    };

    const renderContent = () => {
        switch (uploadStatus) {
            case 'initial':
                return (
                    <>
                        {showInitialText && (
                            <>
                                <Header>
                                    <Title>Create a document</Title>
                                </Header>
                                <Header2>
                                    <Title2>Choose a template to create a document, or begin with a blank one.</Title2>
                                </Header2>
                            </>
                        )}
                        <SearchRow>
                            <SearchWrapper>
                                <FaSearch style={{ color: "#697077" }} />
                                <SearchInput type="text" placeholder="Search Templates" />
                            </SearchWrapper>
                            <FileDrop
                                onDragOver={handleDragOver}
                                onDrop={handleDrop}
                                onDragLeave={handleDragLeave}
                                onClick={triggerFileInput}>
                                <div><img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/tabler_drag-drop.svg" alt="drag and drop" height={22} /></div>
                                <div style={{ paddingLeft: '6px' }}>
                                    <div>Drag & drop your files here</div>
                                    <div style={{ color: '#697077', fontSize: 'xx-small' }}>
                                        Supported files: PDF, Word, JPG, PNG, Powerpoint
                                    </div>
                                </div>
                            </FileDrop>
                        </SearchRow>
                        <TemplatesRow>
                            <Link to="/proposal/proposal-editor" style={{ textDecoration: 'none' }}>
                                <TemplateCard src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Blank.svg" />
                                <TemplateTxt>Blank Document</TemplateTxt>
                            </Link>
                            {/* Other template cards */}
                        </TemplatesRow>
                    </>
                );
            case 'complete':
                return (
                    <>
                        <Header>
                            <Title>Your document is ready</Title>
                        </Header>
                        <Header2>
                            <Title2>{selectedFiles[0].name} has been selected successfully</Title2>
                        </Header2>
                    </>
                );
            case 'error':
                return (
                    <>
                        <Header>
                            <Title>The file failed to upload</Title>
                        </Header>
                        <Header2>
                            <Title2>"We apologize- either the document type is not supported, or an unexpected error has occurred."</Title2>
                        </Header2>
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <TryAgainButton onClick={triggerFileInput}>
                                Try Again
                            </TryAgainButton>
                        </div>
                    </>
                );
            default:
                return null;
        }
    };

    const getCookie = (name) => {
        const match = document.cookie.match(
            new RegExp("(^| )" + name + "=([^;]+)")
        );
        if (match) {
            return match[2];
        }
        return null;
    };

    const handleCreateProposal = async () => {
        const token = getCookie("jwt");
        if (!token) {
            toast.error("User is not authenticated. Please login.");
            return;
        }
        try {
            let response = await axios.post(
                "https://dev-backend.centrixhub.ai/api/proposals",
                {
                    documentName,
                    projectManager: "673b16ea4ea30e897c4704ce",
                    participants: ["674d5f87feb7c691e9fdca68"],
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                    withCredentials: true,
                }
            );

            if (response.data.status === "success") {
                console.log("Proposal Created:", response.data);
            }
        } catch (err) {
            console.log("Error Creating a Proposal", err);
        } finally {
            setDocumentName('');
        }
    };

    return (
        <FormDiv>
            <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleFileSelect}
                multiple
                accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.ppt,.pptx"
            />
            <PinkLine />
            <StepRow>
                <div></div>
                <div style={{ display: 'flex' }}>
                    <Step onClick={() => handleRadioChange("Step 1")}>
                        <CustomRadio>
                            <input
                                type="radio"
                                value="Step "
                                checked={checkedSteps.includes("Step 1")}
                            />
                            <span />
                        </CustomRadio>
                        <StepLabel checked={checkedSteps.includes("Step 1")}>Step 1</StepLabel>
                    </Step>
                    <Step onClick={() => handleRadioChange("Step 2")}>
                        <CustomRadio>
                            <input
                                type="radio"
                                value="Step "
                                checked={checkedSteps.includes("Step 2")}
                            />
                            <span />
                        </CustomRadio>
                        <StepLabel checked={checkedSteps.includes("Step 2")}>Step 2</StepLabel>
                    </Step>
                    <Step onClick={() => handleRadioChange("Step 3")}>
                        <CustomRadio>
                            <input
                                type="radio"
                                value="Step "
                                checked={checkedSteps.includes("Step 3")}
                            />
                            <span />
                        </CustomRadio>
                        <StepLabel checked={checkedSteps.includes("Step 3")}>Step 3</StepLabel>
                    </Step>
                </div>
                <div style={{ marginTop: '-8%' }}>
                    <ClosePopup icon={faClose} onClick={() => setShowForm(false)} />
                </div>
            </StepRow>

            {(uploadStatus === 'initial' || uploadStatus === 'complete' || uploadStatus === 'error') && renderContent()}

            {selectedStep === "Step 2" && (
                <>
                    <Header>
                        <Title>Add Collaborator</Title>
                    </Header>
                    <Header2>
                        <Title2>Who is expected to receive this document?</Title2>
                    </Header2>
                    <Header3>
                        <div>
                            <DocName>Document Name</DocName>
                            <DocInput type="text" placeholder="New document" value={documentName} onChange={(e) => setDocumentName(e.target.value)} />
                        </div>
                        <div>
                            <DocName>Enter Recipient</DocName>
                            <DocInput type="text" placeholder="Start by entering the name, email or group" />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', width: '48%' }}>
                            <div className="recipient-div">
                                <div className="left-section">
                                    <FontAwesomeIcon icon={faUserPlus} className="user-icon" />
                                    <span>Add recipient</span>
                                </div>
                                <div className="right-section">
                                    <FontAwesomeIcon icon={faCaretDown} className="dropdown-icon" />
                                </div>
                            </div>
                            <SkipTxt>Skip</SkipTxt>
                        </div>
                        <StyledButton size="medium" onClick={handleCreateProposal}>Continue</StyledButton>
                    </Header3>
                </>
            )}
        </FormDiv>
    );
};

export default TemplateForm;