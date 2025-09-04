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
  border-top-left-radius: 6px;
  border-top-right-radius: 6px;
`;

const OptionsDiv = styled.div`
  font-size: small;
  margin-top: 12px;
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
  background: white;
  padding-left: 10px;
  margin: 8px 0px;
  outline: none;
  border: 1px solid lightgrey;
  border-radius: 6px;
  &::placeholder {
    color: lightgrey;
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

const LinkPopup = ({ linkk, linkOptions,setRequireLink,requireLink }) => {
  const [hideShow, setHideShow] = useState("settings");
  const [searchText, setSearchText] = useState("");
  const [filteredOptions, setFilteredOptions] = useState(linkOptions);
  const [showOptions, setShowOptions] = useState(false);

  const handlePreview = () => {
    setHideShow("preview");
  };

  const handleSettings = () => {
    setHideShow("settings");
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchText(value);

    if (value.trim() !== "") {
      const filtered = linkOptions.filter((option) =>
        option.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredOptions(filtered);
    } else {
      setFilteredOptions([]);
    }
  };

  const handleOptionClick = (option) => {
    setSearchText(option);
    setShowOptions(false); // Hide the dropdown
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
          <OptionsDiv>
            <img
              src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/linkIcon.svg"
              alt="link resource"
              height={12}
              style={{ paddingRight: 8 + "px" }}
            />{" "}
            link
          </OptionsDiv>
          <Options style={{ position: "relative" }}>
            <OptionText style={{ color: "lightgrey" }}>
              <input
                type="text"
                placeholder="Search Option"
                value={searchText}
                onChange={handleSearch}
                onClick={() => setShowOptions(!showOptions)}
                style={{
                  outline: "none",
                  border: "none",
                  fontSize: "small",
                  width: "90%",
                }}
              />
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/searchOption.svg" alt="" />
            </OptionText>
            <div style={{ position: "absolute", background: "white" }}>
              {showOptions && (
                <>
                  {filteredOptions.map((v, i) => (
                    <OptionText key={i}>
                      <div>{v}</div>
                    </OptionText>
                  ))}
                </>
              )}
            </div>
          </Options>
          <OptionsDiv>Options</OptionsDiv>
          <Options>
            <OptionText>
              <div>Require an entry in this field</div>
              <CustomCheckbox>
                <input type="checkbox" checked={requireLink} onClick={()=>setRequireLink(!requireLink)} />
                <span />
              </CustomCheckbox>
            </OptionText>
            <OptionText style={{borderBottom:'none'}}>
              <div>Allow users to create new choices</div>
              <CustomCheckbox>
                <input type="checkbox" />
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
            <TitleDiv> {linkk}</TitleDiv>
            <div style={{fontSize: 'x-small', color: '#C72C88', marginRight: -280+'px'}}>{requireLink? '*required' :''}</div>
            <TitleInput
              style={{
                textAlign: "center",
                fontSize: "small",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              name@domain.com
            </TitleInput>
          </div>
        </>
      )}
    </>
  );
};

export default LinkPopup;
