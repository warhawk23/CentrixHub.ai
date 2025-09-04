import { faAngleDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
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
      ? value === "Hot"
        ? "#B50300"
        : value === "Cold"
        ? "#0074C1"
        : value === "Warm"
        ? "#B55E00"
        : "white"
      : headeroptions === "Hot"
      ? "#B50300"
      : headeroptions === "Cold"
      ? "#0074C1"
      : headeroptions === "Warm"
      ? "#B55E00"
      : "white"};
  color: ${({ headeroptions, value }) =>
    !value && headeroptions === "Select Label" ? "black" : "white"};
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
    value === "Hot"
      ? "#B50300"
      : value === "Cold"
      ? "#0074C1"
      : value === "Warm"
      ? "#B55E00"
      : "black"};
  color: ${({ value }) => (value === "" ? "grey" : "white")};
  cursor: pointer;

  &:hover {
    background-color: ${({ value }) =>
      value === "Hot"
        ? "#B50300"
        : value === "Cold"
        ? "#0074C1"
        : value === "Warm"
        ? "#B55E00"
        : "black"};
  }
`;

const LabelDropdown = ({
  options,
  onSelect,
  onClick,
  setIsLabelDropdownOpen,
  isLabelDropdownOpen,
  value,
}) => {
  
  const [selectedValue, setSelectedValue] = useState("Cold");

  const toggleDropdown = () => {
    setIsLabelDropdownOpen(!isLabelDropdownOpen);
    
    if (onClick) onClick(2);
  };

  const handleSelect = (value) => {
    setIsLabelDropdownOpen(false);
    if (onSelect) onSelect(value);
  };
  return (
    <DropdownContainer>
      <DropdownHeader
        value={value}
        dropDownOpen={isLabelDropdownOpen}
        headeroptions={selectedValue}
        onClick={toggleDropdown}
      >
        <span>
          {value || selectedValue }
        </span>
        <FontAwesomeIcon icon={faAngleDown} />
      </DropdownHeader>
      {isLabelDropdownOpen &&  (
        <DropdownList>
          {options.map((option) => (
            <DropdownItem
              key={option.value}
              value={option.value}
              onClick={() => handleSelect(option.value)}
            >
              {option.label}
            </DropdownItem>
          ))}
        </DropdownList>
      )}
    </DropdownContainer>
  );
};

export default LabelDropdown;
