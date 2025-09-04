import React, { useState } from "react";
import { faAngleDown, faSearch,faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import styled from "styled-components";
import './ModalStyles.css';

const CustomCheckbox = styled.label`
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

const EditChecklist = ({ field, index, handleFocus,handleChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState(field.value || "");
  const [options, setOptions] = useState(field.options);
  const [selectedOptions, setSelectedOptions] = useState(
    search ? [search.toString().trim()] : []
  );  const [newOption, setNewOption] = useState(""); // State for the new option input
  const [showInput, setShowInput] = useState(false); // Toggle input visibility

  const handleAddOption = () => {
    if (newOption.trim() !== "" && !options.includes(newOption)) {
      setOptions([...options, newOption]);
      setNewOption(""); // Clear input after adding 
      setShowInput(false); // Hide input field
    }
  };

  const handleCheckboxToggle = (option) => {
    setSelectedOptions((prevSelected) => {
      const updatedSelected = prevSelected.includes(option)
        ? prevSelected.filter((item) => item !== option) // Remove if unchecked
        : [...prevSelected, option]; // Add if checked
      
      // Call handleChange with the updated array
      handleChange(field.uniqueId, updatedSelected);
      return updatedSelected;
    });
  };
  return (
    <div
      style={{
        position: "relative",
        width: "89%",
      }}
    >
      <FontAwesomeIcon
        icon={search === "" ? faSearch : faAngleDown}
        style={{
          position: "absolute",
          top: "10px",
          right: "8px",
          color: `${search === "" ? "#aaa" : "black"}`,
          fontSize: "12px",
        }}
      />
      {/* Render small divs for selected options */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          position: "absolute",
          top: "50%",
          left: "8px",
          transform: "translateY(-50%)",
          gap: "4px",
          pointerEvents: "none", // Ensure the input remains clickable
        }}
      >
        {selectedOptions.map((option) => (
          <div
            key={option}
            style={{
              background: "#C72C88",
              color: "white",
              padding: "4px 8px",
              fontSize: "12px",
              borderRadius: "4px",
              whiteSpace: "nowrap",
            }}
          >
            ✔ {option}
          </div>
        ))}
      </div>
      {/* Input field */}
      <input
        type="text"
        name={`${field.name}-${index}`}
        placeholder={`${selectedOptions.length === 0 ? 'Search Option': ''}`}
        value={search}
        onFocus={() => handleFocus(`${field.id}-${index}`)}
        onClick={() => setIsOpen(!isOpen)}
        onChange={(e) => setSearch(e.target.value)}
        required
        style={{
          padding: "8px 8px",
          paddingLeft: "8px", // Adjust for selected divs
          borderRadius: "4px",
          border: `1px solid ${isOpen ? "#C72C88" : "#ccc"}`,
          width: "96%",
          fontSize: "small",
          outline: "none",
        }}
      />
      {isOpen && (
        <ul
          className="scrollable-content"
          style={{
            listStyle: "none",
            zIndex: '1',
            padding: 0,
            margin: 0,
            border: "1px solid #ccc",
            borderRadius: "6px",
            backgroundColor: "#fff",
            position: "absolute",
            width: "100%",
            maxHeight: "150px",
            overflowY: "auto",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          {options.map((option) => (
            <li
              key={option.value}
              style={{
                fontSize: "small",
                padding: "8px",
                cursor: "pointer",
                borderBottom: "1px solid #eee",
              }}
            >
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>{option.value? option.value: option}</span>
                  <CustomCheckbox>
                    <input
                      type="checkbox"
                      onClick={() => handleCheckboxToggle(option.value? option.value: option) // Update formData with selected option
                      }
                      checked={selectedOptions.includes(option.value? option.value: option)}
                      readOnly
                    />
                    <span />
                  </CustomCheckbox>
                </div>
            </li>
          ))}
           {showInput && (
            <li
              style={{
                display: "flex",
                alignItems: "center",
                padding: "8px",
                borderBottom: "1px solid #eee",
              }}
            >
              <input
                type="text"
                value={newOption}
                onChange={(e) => {setNewOption(e.target.value)}}
                placeholder="Enter new option"
                style={{
                  flex: 1,
                  padding: "6px",
                  border: "1px solid #ccc",
                  borderRadius: "4px",
                  fontSize: "small",
                  marginRight: "8px",
                }}
              />
              <button
                onClick={handleAddOption}
                style={{
                  padding: "4px 8px",
                  border: "none",
                  backgroundColor: "#C72C88",
                  color: "white",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "small",
                }}
              >
                ✔ 
              </button>
              <button
                onClick={()=>{setShowInput(!showInput)}}
                style={{
                  padding: "5px 8px",
                  border: "none",
                  marginLeft : 10+'px',
                  backgroundColor: "#C72C88",
                  color: "white",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "small",
                }}
              >
                <FontAwesomeIcon icon={faTrash} />
              </button>
            </li>
          )}
          {field.choices &&
          <li
          onClick={() => setShowInput(true)}
          style={{
            padding: "8px",
            cursor: "pointer",
            color: "#10898F",
            fontSize: "small",
          }}
        >
          + Add New Option
        </li> }
        </ul>
      )}
    </div>
  );
};

export default EditChecklist;

