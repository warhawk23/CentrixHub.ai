import React, { useState } from "react";
import styled from "styled-components";
import { FaPen, FaUpload } from "react-icons/fa";
import { PDFDocument } from "pdf-lib";

const PopupContainer = styled.div`
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  padding: 20px;
  width: 600px;
  z-index: 1000;
  font-family: Arial, sans-serif;
`;

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.4);
  z-index: 999;
`;

const Header = styled.div`
  font-size: 18px;
  font-weight: bold;
  margin-bottom: 15px;
`;

const TabBar = styled.div`
  display: flex;
  align-items: center;
  width: 50%;
  margin-bottom: 10px;
  padding-bottom: 10px;
`;

const Tab = styled.button`
  flex: 1;
  padding: 6px 0;
  border: none;
  background: none;
  font-size: 12px;
  margin: 1px;
  color: #5d5d5d;
  display: flex;
  text-align: center;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  gap: 2px;
  &:hover,
  &.active {
    color: #10898f;
    background-color: #daedee;
    border-radius: 5px;
  }
`;

const ContentRow = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  align-items: flex-start;
`;

const CanvasWrapper = styled.div`
  flex: 4; /* Proportion for 80% width */
  height: 200px;
  border-radius: 5px;
  background-color: #f9f9f9;
  border: 1px solid #5d5d5d;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: visible; /* Allow floating elements to overflow */
`;

const UploadArea = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 160px;

  border-radius: 5px;
  background-color: #f9f9f9;
  padding: 20px;
  text-align: center;
  gap: 5px; /* Add spacing between elements */
`;
const UploadTextWrapper = styled.div`
  border: 1.5px dashed #10898f;
  padding: 10px;
  border-radius: 10px;
  background-color: rgba(249, 249, 249, 0.6);
`;
const UploadText = styled.div`
  font-size: 12px; /* Larger text for better visibility */
  font-weight: bold;
  color: #10898f;
`;

const SupportedFilesText = styled.div`
  font-size: 10px; /* Smaller font for subtitle */
  color: #888;
`;

const SelectButton = styled.button`
  margin-top: 10px;
  padding: 8px 15px;
  border: none;
  background-color: #10898f;
  color: #fff;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background-color: #0b5e62;
  }
`;
const TermsWrapper = styled.div`
  flex: 1; /* Proportion for 20% width */
  font-size: 12px;
  color: #555;
  word-wrap: break-word;

  a {
    color: #10898f;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
`;

const Button = styled.button`
  padding: 8px 15px;
  border: none;
  background-color: ${(props) => (props.primary ? "#10898f" : "#fff")};
  color: ${(props) => (props.primary ? "#fff" : "#10898f")};
  border: ${(props) => (props.primary ? "none" : "1px solid #10898f")};
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;

  &:hover {
    background-color: ${(props) => (props.primary ? "#0b5e62" : "#e0f7f7")};
  }
`;

const SignatureImageWrapper = styled.img`
  max-width: 100%;
  max-height: 100%;
  border-radius: 5px;
`;

const SignaturePopup = ({ isVisible, onClose }) => {
  const [activeTab, setActiveTab] = useState("draw");
  const [signatureValue, setSignatureValue] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false); // New state for confirmation
  const [uploadedFileName, setUploadedFileName] = useState("");
  const [uploadedSignature, setUploadedSignature] = useState("");
  const [uploadedFileType, setUploadedFileType] = useState("");

  const handleUpload = async (event) => {
    const file = event.target.files[0]; // Get the selected file
    if (file) {
      setUploadedFileName(file.name); // Store the file name
      setUploadedFileType(file.type); // Store the file type
      setActiveTab("mySignature"); // Automatically switch to My Signature tab

      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setUploadedSignature(reader.result); // Store image data for preview
          setSignatureValue(reader.result); // Set as the current signature
        };
        reader.readAsDataURL(file); // Convert to base64 for preview
      } else if (file.type === "application/pdf") {
        const pdfjsLib = await import("pdfjs-dist/webpack");
        const pdf = await pdfjsLib.getDocument(await file.arrayBuffer())
          .promise;
        const page = await pdf.getPage(1); // Get the first page of the PDF
        const viewport = page.getViewport({ scale: 1.5 });

        // Create a canvas element to render the page
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({ canvasContext: context, viewport }).promise;

        // Convert the canvas to a data URL
        setUploadedSignature(canvas.toDataURL("image/png"));
        setSignatureValue(canvas.toDataURL("image/png"));
      } else if (
        file.type === "application/msword" || // DOC
        file.type ===
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document" // DOCX
      ) {
        const mammoth = await import("mammoth/mammoth.browser");
        const result = await mammoth.extractRawText({
          arrayBuffer: await file.arrayBuffer(),
        });

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        canvas.width = 800; // Adjust dimensions as needed
        canvas.height = 200;

        context.fillStyle = "#FFF";
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.fillStyle = "#000";
        context.font = "16px Arial";
        context.fillText(result.value.substring(0, 200), 10, 50); // Display the first 200 characters

        setUploadedSignature(canvas.toDataURL("image/png")); // Use the snapshot
        setSignatureValue(canvas.toDataURL("image/png"));
      } else {
        setUploadedSignature(null); // No preview for unsupported files
        setSignatureValue(""); // Clear signature value
      }
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === "mySignature") {
    }
  };

  const handleConfirm = () => {
    if (activeTab === "upload") {
      setSignatureValue(uploadedSignature); // Save uploaded signature
    }
    setIsConfirmed(true); // Update confirmation state
    setActiveTab("mySignature"); // Switch to My Signature tab
  };

  if (!isVisible) return null;

  return (
    <>
      <Overlay onClick={onClose} />
      <PopupContainer>
        <Header>Signature</Header>
        <TabBar>
          <Tab
            className={activeTab === "upload" ? "active" : ""}
            onClick={() => handleTabChange("upload")}
          >
            <FaUpload />
            Upload
          </Tab>
          <Tab
            className={activeTab === "mySignature" ? "active" : ""}
            onClick={() => handleTabChange("mySignature")}
          >
            <FaPen />
            My Signature
          </Tab>
        </TabBar>
        <ContentRow>
          <CanvasWrapper>
            {activeTab === "upload" && (
              <UploadArea>
                <UploadTextWrapper>
                  {uploadedFileName ? (
                    <div
                      style={{
                        textAlign: "center",
                        color: "#10898f",
                        fontWeight: "bold",
                        marginTop: "10px",
                      }}
                    >
                      Uploaded File: {uploadedFileName}
                    </div>
                  ) : (
                    <div>
                      <UploadText>Drag & drop your files here</UploadText>
                      <SupportedFilesText>
                        Supported files: Images, PDFs, Docs, and more
                      </SupportedFilesText>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="*"
                    style={{ display: "none" }}
                    id="file-input"
                    onChange={handleUpload}
                  />
                </UploadTextWrapper>
                <SelectButton
                  onClick={() => document.getElementById("file-input").click()}
                >
                  Select file
                </SelectButton>
              </UploadArea>
            )}

            {activeTab === "mySignature" && signatureValue && (
              <SignatureImageWrapper
                src={signatureValue}
                alt="Uploaded Stamp"
              />
            )}
          </CanvasWrapper>
          <TermsWrapper>
            By electronically signing this document, I confirm that my digital
            signature and initials are legally equivalent to a handwritten
            signature for all documents, including legally binding agreements. I
            <span style={{ color: "#1E925E" }}>Privacy Policy</span> and{" "}
            <span style={{ color: "#1E925E" }}>Terms of Use</span>.
          </TermsWrapper>
        </ContentRow>
        <ButtonGroup>
          <Button onClick={onClose}>Cancel</Button>
          <Button primary onClick={handleConfirm}>
            Confirm
          </Button>
        </ButtonGroup>
      </PopupContainer>
    </>
  );
};

export default SignaturePopup;
