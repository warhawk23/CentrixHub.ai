import React, { useRef, useState } from "react";
import styled from "styled-components";
import { SketchPicker } from "react-color";
import { FaPen, FaFont, FaUpload, FaSignature } from "react-icons/fa";
import { MdClose } from "react-icons/md";
import { IoMdColorFill } from "react-icons/io";
import { useDispatch } from "react-redux";
import { setSignatureInitials } from "../../../../store/signatureInitialSlice";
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

const TextField = styled.input`
  flex: 2;
  margin-left: 10px;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 5px;
  visibility: ${(props) => (props.visible ? "visible" : "hidden")};
  opacity: ${(props) => (props.visible ? "1" : "0")};
  transition: opacity 0.3s ease, visibility 0.3s ease;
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

const Canvas = styled.canvas`
  width: 100%;
  height: 100%;
`;

const IconContainer = styled.div`
  position: absolute;
  top: 5px;
  display: flex;
  justify-content: space-between;
  width: 96%;
  padding: 0 10px;
`;

const Icon = styled.div`
  cursor: pointer;
  color: #555;
  font-size: 14px;
  &:hover {
    color: #10898f;
  }
`;

const ClearIcon = styled.div`
  cursor: pointer;
  color: white;
  font-size: 14px;
  background-color: rgba(247, 190, 47, 0.8);
  border-radius: 5px;
  padding: 5px 7px;
  &:hover {
    color: #10898f;
  }
`;
const DropdownWrapper = styled.div`
  border: none;
  border-radius: 4px;
  padding: 6px 10px;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  width: 110px; /* Reduced width */
  background-color: #f9f9f9;
  cursor: pointer;
  overflow: hidden;
`;

const Dropdown = styled.select`
  appearance: none;
  background-color: #f9f9f9;
  border: none;
  font-size: 14px;
  font-family: Arial, sans-serif;
  color: #888;
  cursor: pointer;
  padding: 0;
  margin: 0;
  outline: none;
  width: 100%; /* Ensure it fits the wrapper */

  &:focus {
    outline: none;
  }

  &:hover {
    color: #000;
  }

  &::-ms-expand {
    display: none;
  }

  &::after {
    content: "\\25BC";
    font-size: 12px;
    margin-left: 5px;
    color: #888;
    pointer-events: none;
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

const ColorPickerWrapper = styled.div`
  position: absolute;
  top: 50px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1500; /* Increased z-index to ensure it appears above everything */
  background-color: #fff;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.2);
  padding: 10px;
  border-radius: 8px;
  overflow: visible; /* Ensure it can overflow */
`;

const CloseIcon = styled.div`
  position: absolute;
  top: 5px;
  right: 5px;
  cursor: pointer;
  color: #555;
  &:hover {
    color: red;
  }
`;

const Line = styled.div`
  position: absolute;
  bottom: 30%;
  left: 10%;
  width: 80%;
  height: 1px;
  background-color: #888; /* Line color */
`;

const SignatureCanvas = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const SignatureText = styled.div`
  font-family: ${(props) => props.fontFamily};
  font-size: 24px;
  color: ${(props) => props.color};
  text-align: center;
`;

const SignatureImageWrapper = styled.img`
  max-width: 100%;
  max-height: 100%;
  border-radius: 5px;
`;
const SignaturePopup = ({ isVisible, onClose, id }) => {
  const [activeTab, setActiveTab] = useState("draw");
  const [signatureText, setSignatureText] = useState("");
  const [selectedFont, setSelectedFont] = useState("Arial");
  const [selectedColor, setSelectedColor] = useState("#000");
  const [showColorPicker, setShowColorPicker] = useState(false);
  const canvasRef = useRef(null);
  const [signatureValue, setSignatureValue] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);
  const dispatch = useDispatch();
  const clearCanvas = () => {
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
      setSignatureValue(""); // Clear signature value
      setIsConfirmed(false); // Reset confirmation on clear
    }
  };

  const handleDraw = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (e.type === "mousedown") {
      ctx.beginPath();
      ctx.moveTo(x, y);
    } else if (e.type === "mousemove" && e.buttons === 1) {
      ctx.strokeStyle = selectedColor;
      ctx.lineWidth = 2;
      ctx.lineTo(x, y);
      ctx.stroke();
    }
  };

  const handleColorChange = (color) => {
    setSelectedColor(color.hex);
  };
  const handleTabChange = (tab) => {
    setActiveTab(tab);

    if (tab === "mySignature") {
      if (activeTab === "type" && signatureText) {
        // Set initials when switching to "My Signature" tab from "Type"
        setSignatureValue(extractInitials(signatureText));
      } else if (activeTab === "draw" && canvasRef.current) {
        const canvas = canvasRef.current;
        setSignatureValue(canvas.toDataURL()); // Save the drawing as an image
      }
    }
  };

  const handleConfirm = () => {
    if (activeTab === "draw") {
      const canvas = canvasRef.current;
      const signatureData = canvas.toDataURL(); // Convert canvas to image data URL
      setSignatureValue(signatureData); // Store the canvas as image data
      dispatch(setSignatureInitials({ value: signatureData, id: id }));
    } else if (activeTab === "type") {
      setSignatureValue(signatureText); // Store typed signature
      dispatch(setSignatureInitials({ value: signatureText, id: id })); // Store typed signature with ID
    }
    setIsConfirmed(true); // Update confirmation state
    onClose();
  };
  const extractInitials = (text) => {
    if (!text) return "";
    return text
      .split(" ") // Split by spaces
      .filter((word) => word.length > 0) // Remove empty words
      .map((word) => word[0].toUpperCase()) // Take the first letter and convert to uppercase
      .join(""); // Join all initials
  };
  const fontOptions = [
    "Abadi MT Condensed Light",
    "Albertus Extra Bold",
    "Albertus Medium",
    "Antique Olive",
    "Arial",
    "Arial Black",
    "Arial MT",
    "Arial Narrow",
    "Bazooka",
    "Book Antiqua",
    "Bookman Old Style",
    "Boulder",
    "Calisto MT",
    "Calligrapher",
    "Century Gothic",
    "Century Schoolbook",
    "Cezanne",
    "CG Omega",
    "CG Times",
    "Charlesworth",
    "Chaucer",
    "Clarendon Condensed",
    "Comic Sans MS",
    "Copperplate Gothic Bold",
    "Copperplate Gothic Light",
    "Cornerstone",
    "Coronet",
    "Courier",
    "Courier New",
    "Cuckoo",
    "Dauphin",
    "Denmark",
    "Fransiscan",
    "Garamond",
    "Geneva",
    "Haettenschweiler",
    "Heather",
    "Helvetica",
    "Herald",
    "Impact",
    "Jester",
    "Letter Gothic",
    "Lithograph",
    "Lithograph Light",
    "Long Island",
    "Lucida Console",
    "Lucida Handwriting",
    "Lucida Sans",
    "Lucida Sans Unicode",
    "Marigold",
    "Market",
    "Matisse ITC",
    "MS LineDraw",
    "News GothicMT",
    "OCR A Extended",
    "Old Century",
    "Pegasus",
    "Pickwick",
    "Poster",
    "Pythagoras",
    "Sceptre",
    "Sherwood",
    "Signboard",
    "Socket",
    "Steamer",
    "Storybook",
    "Subway",
    "Tahoma",
    "Technical",
    "Teletype",
    "Tempus Sans ITC",
    "Times",
    "Times New Roman",
    "Times New Roman PS",
    "Trebuchet MS",
    "Tristan",
    "Tubular",
    "Unicorn",
    "Univers",
    "Univers Condensed",
    "Vagabond",
    "Verdana",
    "Westminster",
    "Allegro",
    "Amazone BT",
    "AmerType Md BT",
    "Arrus BT",
    "Aurora Cn BT",
    "AvantGarde Bk BT",
    "AvantGarde Md BT",
    "BankGothic Md BT",
    "Benguiat Bk BT",
    "BernhardFashion BT",
    "BernhardMod BT",
    "BinnerD",
    "Bremen Bd BT",
    "CaslonOpnface BT",
    "Charter Bd BT",
    "Charter BT",
    "ChelthmITC Bk BT",
    "CloisterBlack BT",
    "CopperplGoth Bd BT",
    "English 111 Vivace BT",
    "EngraversGothic BT",
    "Exotc350 Bd BT",
    "Freefrm721 Blk BT",
    "FrnkGothITC Bk BT",
    "Futura Bk BT",
    "Futura Lt BT",
    "Futura Md BT",
    "Futura ZBlk BT",
    "FuturaBlack BT",
    "Galliard BT",
    "Geometr231 BT",
    "Geometr231 Hv BT",
    "Geometr231 Lt BT",
    "GeoSlab 703 Lt BT",
    "GeoSlab 703 XBd BT",
    "GoudyHandtooled BT",
    "GoudyOLSt BT",
    "Humanst521 BT",
    "Humanst 521 Cn BT",
    "Humanst521 Lt BT",
    "Incised901 Bd BT",
    "Incised901 BT",
    "Incised901 Lt BT",
    "Informal011 BT",
    "Kabel Bk BT",
    "Kabel Ult BT",
    "Kaufmann Bd BT",
    "Kaufmann BT",
    "Korinna BT",
    "Lydian BT",
    "Monotype Corsiva",
    "NewsGoth BT",
    "Onyx BT",
    "OzHandicraft BT",
    "PosterBodoni BT",
    "PTBarnum BT",
    "Ribbon131 Bd BT",
    "Serifa BT",
    "Serifa Th BT",
    "ShelleyVolante BT",
    "Souvenir Lt BT",
    "Staccato222 BT",
    "Swis721 BlkEx BT",
    "Swiss911 XCm BT",
    "TypoUpright BT",
    "ZapfEllipt BT",
    "ZapfHumnst BT",
    "ZapfHumnst Dm BT",
    "Zurich BlkEx BT",
    "Zurich Ex BT",
  ];

  if (!isVisible) return null;

  return (
    <>
      <Overlay onClick={onClose} />
      <PopupContainer>
        <Header>Initials</Header>
        <TabBar>
          <TextField
            visible={activeTab === "type"}
            placeholder="Type your signature..."
            value={signatureText}
            onChange={(e) => setSignatureText(e.target.value)}
          />
          <Tab
            className={activeTab === "draw" ? "active" : ""}
            onClick={() => handleTabChange("draw")}
          >
            <FaSignature />
            Draw
          </Tab>
          <Tab
            className={activeTab === "type" ? "active" : ""}
            onClick={() => handleTabChange("type")}
          >
            <FaFont />
            Type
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
            <IconContainer>
              <Icon onClick={() => setShowColorPicker(!showColorPicker)}>
                <IoMdColorFill />
              </Icon>
              {activeTab === "draw" ? (
                <ClearIcon onClick={clearCanvas}>Clear</ClearIcon>
              ) : activeTab === "type" ? (
                <DropdownWrapper>
                  <Dropdown
                    value={selectedFont}
                    onChange={(e) => setSelectedFont(e.target.value)}
                  >
                    <option value="" disabled>
                      Select Fonts
                    </option>
                    {fontOptions.map((font) => (
                      <option
                        key={font}
                        value={font}
                        style={{ fontFamily: font }}
                      >
                        {font}
                      </option>
                    ))}
                  </Dropdown>
                </DropdownWrapper>
              ) : null}
            </IconContainer>
            {showColorPicker && (
              <ColorPickerWrapper>
                <CloseIcon onClick={() => setShowColorPicker(false)}>
                  <MdClose />
                </CloseIcon>
                <SketchPicker
                  color={selectedColor}
                  onChangeComplete={(color) => setSelectedColor(color.hex)}
                />
              </ColorPickerWrapper>
            )}
            {activeTab === "draw" && (
              <>
                <Canvas
                  ref={canvasRef}
                  width={400}
                  height={150}
                  onMouseDown={handleDraw}
                  onMouseMove={handleDraw}
                />
                <Line />
              </>
            )}
            {activeTab === "type" && (
              <SignatureCanvas>
                <Line />
                <SignatureText fontFamily={selectedFont} color={selectedColor}>
                  {signatureText}
                </SignatureText>
              </SignatureCanvas>
            )}

            {activeTab === "mySignature" && (
              <CanvasWrapper>
                <Line />
                {signatureValue ? (
                  signatureValue.startsWith("data:image") ? (
                    <SignatureImageWrapper
                      src={signatureValue}
                      alt="My Signature"
                    />
                  ) : (
                    <SignatureText
                      fontFamily={selectedFont}
                      color={selectedColor}
                    >
                      {/* Display extracted initials */}
                      {signatureValue}
                    </SignatureText>
                  )
                ) : (
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: "100%",
                      color: "#888",
                    }}
                  >
                    No signature available
                  </div>
                )}
              </CanvasWrapper>
            )}
          </CanvasWrapper>
          <TermsWrapper>
            By electronically signing this document, I confirm that my digital
            signature and initials are legally equivalent to a handwritten
            signature for all documents, including legally binding agreements. I
            also agree to the <a href="#">Privacy Policy</a> and{" "}
            <a href="#">Terms of Use</a>.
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
