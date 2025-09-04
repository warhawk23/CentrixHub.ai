import { faAngleDown, faArrowDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import styled from "styled-components";

const DropdownContainer = styled.div`
  position: relative;
  width: 100%;
`;

const DropdownHeader = styled.div`
  width: 85%;
  padding: 8px;
  border: 1px solid ${({ dropDownOpen }) => (dropDownOpen ? "#C72C88" : "#ccc")};
  border-radius: 4px;
  cursor: pointer;
  background-color: ${({ value, headeroptions }) =>
    value
      ? value === "New"
        ? "rgba(16, 137, 143, 1)"
        : value === "In Progress"
        ? "#C72C88"
        : value === "Contacted"
        ? "#E39880"
        : value === "Proposed"
        ? "#2CC7AB"
        : value === "Negotiated"
        ? "#2C9BC7"
        : value === "Deal"
        ? "#EBBE24"
        : value === "Closed"
        ? "#FF1414"
        : "white"
      : headeroptions === "New"
      ? "rgba(16, 137, 143, 1)"
      : headeroptions === "In Progress"
      ? "#C72C88"
      : headeroptions === "Contacted"
      ? "#E39880"
      : headeroptions === "Proposed"
      ? "#2CC7AB"
      : headeroptions === "Negotiated"
      ? "#2C9BC7"
      : headeroptions === "Deal"
      ? "#EBBE24"
      : headeroptions === "Closed"
      ? "#FF1414"
      : "white"};
  color: ${({ headeroptions, value }) =>
    !value && headeroptions === "Select Status" ? "black" : "white"};
  font-size: small;
  display: flex;
  justify-content: space-between;
`;


const DropdownList = styled.ul`
  position: absolute;
  width: 89%;
  top: 99%;
  left: 0;
  right: 0;
  margin: 0;
  padding: 0;
  list-style: none;
  border: 1px solid #ccc;
  border-radius: 4px;
  background-color: #fff;
  z-index: 2;
  font-size: small;
`;

const DropdownItem = styled.li`
  padding: 8px;
  background-color: ${({ value }) =>
    value === "New"
      ? "#10898F"
      : value === "In Progress"
      ? "#C72C88"
      : value === "Contacted"
      ? "#E39880"
      : value === "Proposed"
      ? "#2CC7AB"
      : value === "Negotiated"
      ? "#2C9BC7"
      : value === "Deal"
      ? "#EBBE24"
      : value === "Closed"
      ? "#FF1414"
      : "black"};
  color: ${({ value }) => (value === "" ? "grey" : "white")};
  cursor: pointer;

  &:hover {
    background-color: ${({ value }) =>
      value === "New"
      ? "#10898F"
      : value === "In Progress"
      ? "#C72C88"
      : value === "Contacted"
      ? "#E39880"
      : value === "Proposed"
      ? "#2CC7AB"
      : value === "Negotiated"
      ? "#2C9BC7"
      : value === "Deal"
      ? "#EBBE24"
      : value === "Closed"
      ? "#FF1414"
      : "black"};
  }
`;

const CustomDropdown = ({
  options,
  onSelect,
  onClick,
  setIsDropdownOpen,
  isDropdownOpen,
  isLabelDropdownOpen,
  setIsLabelDropdownOpen,
  value,
}) => {
  
  

  
  const handleSelect = (selectedValue) => {
    setIsDropdownOpen(false);
    
    if (onSelect) onSelect(selectedValue);
  };

  return (
    <DropdownContainer >
      <DropdownHeader 
      value={value}
      dropDownOpen={isDropdownOpen}
        headeroptions={value}
        onClick={() => {
          setIsDropdownOpen(!isDropdownOpen); 
          setIsLabelDropdownOpen(false);
        }}      >
        <span>
          {value || "Select Status"}
        </span>
        <FontAwesomeIcon icon={faAngleDown} />
      </DropdownHeader>
      {isDropdownOpen &&(
        <DropdownList>
          {options.map((option) => (
            <DropdownItem
              key={option.value}
              value={option.value}
              onClick={() =>  handleSelect(option.value)}
            >
              {option.label}
            </DropdownItem>
          ))}
        </DropdownList>
      )}
    </DropdownContainer>
  );
};

export default CustomDropdown;
