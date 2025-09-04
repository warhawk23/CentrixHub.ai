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
const Preview = styled.div`
  width: 94%;
  margin: 8px 0px;
  outline: none;
  font-size: small;
  border: 1px solid lightgrey;
  background: white;
  border-radius: 6px;
  margin-bottom: 22px;
`;
const MenuDiv = styled.div`
  font-size: smaller;
  margin: 8px 0px;
  width: 100%;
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
  margin-top: 14px;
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
  margin: 18px 0px 0px 0px;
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

const CheckListPopup = ({
  FilterOption,
  OptionChange,
  checkListOptions,
  AddOption,
  checkkList,
  setRequireChecklist,
  requireChecklist,
  choices,
  setChoices,
}) => {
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
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <MenuDiv>
              <img
                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Checkbox_Check.svg" 
                height={13}
                style={{ marginRight: 10 + "px" }}
                alt="check"
              />{" "}
              Choices
            </MenuDiv>
            <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Add_Plus+copy.svg" style={{cursor:'pointer'}} alt="plus" height={13} onClick={AddOption} />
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
                <RadioOptions
                  type="text"
                  value={v}
                  onChange={(e) => OptionChange(i, e.target.value, "checklist")}
                />
                <img
                  src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/optionMinus.svg" 
                  onClick={() => FilterOption(i)}
                  alt="minus"
                  style={{ marginRight: -4 + "px", cursor: "pointer" }}
                  height={17}
                />
              </div>
            );
          })}
          <OptionsDiv>Options</OptionsDiv>
          <Options>
            <OptionText>
              <div>Require an entry in this field</div>
              <CustomCheckbox>
                <input
                  type="checkbox"
                  checked={requireChecklist}
                  onClick={() => setRequireChecklist(!requireChecklist)}
                />
                <span />
              </CustomCheckbox>
            </OptionText>
            <OptionText style={{borderBottom:'none'}}>
              <div>Allow users to create new choices</div>
              <CustomCheckbox>
                <input type="checkbox" checked={choices} onClick={()=>setChoices(!choices)} />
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
              width: 100 + "%",
              borderRadius: 6 + "px",
              display: "flex",
              justifyContent: "center",
              flexDirection: "column",
              alignItems: "center",
              marginTop: 16 + "px",
            }}
          >
            <TitleDiv>{checkkList}</TitleDiv>
            <div
              style={{
                fontSize: "x-small",
                color: "#C72C88",
                marginRight: -280 + "px",
              }}
            >
              {requireChecklist ? "*required" : ""}
            </div>
            <Preview>
              <OptionText style={{ color: "lightgrey" }}>
                <input
                  type="text"
                  placeholder="Search Option"
                  style={{ outline: "none", border: "none", fontSize: "small" }}
                />{" "}
                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/searchOption.svg"  alt="search" />
              </OptionText>
              {checkListOptions.map((v, i) => {
                return (
                  <OptionText>
                    <div key={i}>{v}</div>
                    <CustomCheckbox>
                      <input type="checkbox" />
                      <span />
                    </CustomCheckbox>
                  </OptionText>
                );
              })}
              {choices && 
              <OptionText style={{ color: "#10898F" }}>
              +Add New Option
            </OptionText>
              }
              
            </Preview>
          </div>
        </>
      )}
    </>
  );
};

export default CheckListPopup;
