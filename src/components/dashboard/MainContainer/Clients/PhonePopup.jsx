import React, { useState } from "react";
import styled from "styled-components";

const DescriptionDiv = styled.div`
  font-size: smaller;
  margin: 8px 0px;
  width: 100%;
  position: relative;
  display: flex;
  align-items: center;
  border-bottom: 1px solid lightgrey;
  padding-bottom: 6px;
`;

const Options = styled.div`
  width: 100%;
  margin: 8px 0px;
  outline: none;
  font-size: small;
  border: 1px solid lightgrey;
`;
const OptionsDiv = styled.div`
  font-size: small;
  margin-top: 24px;
`;

const Tab = styled.span`
  font-size: small;
  padding: 0px 8px 4px 8px;
  cursor: pointer;
  position: relative;
  color: ${({ active }) => (active ? "black" : "grey")};
`;

const Slider = styled.div`
  position: absolute;
  bottom: 0;
  left: ${({ position }) => position};
  height: 4px;
  width: 68px;
  background-color: #10898f;
  border-radius: 3px;
  transition: left 0.3s ease-in-out;
`;
const OptionText = styled.div`
  border-bottom: 1px solid lightgrey;
  padding: 10px 14px;
  display: flex;
  justify-content: space-between;
`;

const TitleDiv = styled.div`
  font-size: small;
  width: 100%;
  padding-left: 24px;
`;
const TitleInput = styled.div`
  width: 90%;
  height: 40px;
  padding-left: 10px;
  margin: 8px 0px;
  background: white;
  outline: none;
  border: 1px solid lightgrey;
  border-radius: 6px;
  &::placeholder {
    color: lightgrey;
  }
`;
const CustomRadio = styled.label`
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;
  input[type="radio"] {
    opacity: 0;
    position: absolute;
    cursor: pointer;
  }

  span {
    width: 10px;
    height: 10px;
    display: inline-block;
    border: 2px solid lightgray;
    border-radius: 20px;
    position: relative;
    transition: background-color 0.3s ease, border-color 0.3s ease;

    &:before {
      content: "";
      position: absolute;
      top: 47%;
      left: 50%;
      width: 6px;
      height: 6px;
      background-color: lightgrey;
      transform: translate(-50%, -50%);
      border-radius: 6px;
      transition: background-color 0.3s ease;
    }
  }

  input[type="radio"]:checked + span {
    border-color: #10898f;
    background-color: #10898f;

    &:before {
      background-color: white;
    }
  }
`;
const CustomCheckbox = styled.label`
  margin-right: -4px;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;

  input[type="checkbox"] {
    opacity: 0;
    position: absolute;
    cursor: pointer;
  }

  span {
    width: 10px;
    height: 10px;
    display: inline-block;
    border: 1px solid lightgray;
    position: relative;
    border-radius: 2px;
    transition: background-color 0.3s ease, border-color 0.3s ease;

    &:after {
      content: "✔";
      position: absolute;
      top: 40%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 8px;
      color: white;
      opacity: 0; /* Hidden by default */
      transition: opacity 0.3s ease;
    }
  }

  input[type="checkbox"]:checked + span {
    border-color: #10898f;
    background-color: #10898f;

    &:after {
      opacity: 1; /* Show the tick when checked */
    }
  }
`;

const PhonePopup = ({ phonee,setRequirePhone,requirePhone,setMultiple,multiple }) => {
  const [hideShow, setHideShow] = useState("settings");

  const handlePreview = () => {
    setHideShow("preview");
  };

  const handleSettings = () => {
    setHideShow("settings");
  };

  return (
    <>
      <DescriptionDiv>
        <Tab onClick={handleSettings} active={hideShow === "settings"}>
          Settings
        </Tab>
        <Tab
          onClick={handlePreview}
          active={hideShow === "preview"}
          style={{ marginLeft: "14px" }}
        >
          Preview
        </Tab>
        <Slider position={hideShow === "settings" ? "0px" : "76px"} />
      </DescriptionDiv>
      {hideShow === "settings" ? (
        <>
          <OptionsDiv>Number Of Entries Allowed</OptionsDiv>
          <Options>
            <OptionText>
              <div>Single</div>
              <CustomRadio>
                <input type="radio" name="radioButton" value={"Single"} />
                <span />
              </CustomRadio>
            </OptionText>
            <OptionText style={{ borderBottom: "none" }}>
              <div>Multiple</div>
              <CustomRadio>
                <input type="radio" name="radioButton" value={"Multiple"} onClick={()=>setMultiple(!multiple)} />
                <span />
              </CustomRadio>
            </OptionText>
          </Options>
          <OptionsDiv>Options</OptionsDiv>
          <Options>
            <OptionText style={{ borderBottom: "none" }}>
              <div>Require an entry in this field</div>
              <CustomCheckbox>
                <input type="checkbox" checked={requirePhone} onClick={()=>setRequirePhone(!requirePhone)} />
                <span />
              </CustomCheckbox>
            </OptionText>
          </Options>
        </>
      ) : (
        <>
          <div
            style={{
              background: "#F3F3F3",
              height: 114 + "px",
              width: 100 + "%",
              borderRadius: 6 + "px",
              display: "flex",
              justifyContent: "center",
              flexDirection: "column",
              alignItems: "center",
              marginTop: 16 + "px",
            }}
          >
            <TitleDiv> {phonee}</TitleDiv>
            <div style={{fontSize: 'x-small', color: '#C72C88', marginRight: -280+'px'}}>{requirePhone? '*required' :''}</div>
            <TitleInput
              style={{
                textAlign: "center",
                fontSize: "small",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              +92 YYY YYYYYYY
            </TitleInput>
          </div>
        </>
      )}
    </>
  );
};
export default PhonePopup;
