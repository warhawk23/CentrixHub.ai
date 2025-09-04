import { faAngleDown, faTrash, faSearch } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import './ModalStyles.css';
import styled from "styled-components";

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

const RadioButtonDropdown = ({ field, index, handleFocus, focus,handleChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [options, setOptions] = useState(field.option);
  const [newOption, setNewOption] = useState(""); // State for the new option input
  const [showInput, setShowInput] = useState(false); // Toggle input visibility

const handleAddOption = () => {
    if (newOption.trim() !== "" && !options.includes(newOption)) {
      setOptions([...options, newOption]);
      setNewOption(""); // Clear input after adding
      setShowInput(false); // Hide input field
    }
  };

  return (
    <div
      style={{
        position: "relative",
        width: "89%",
        
      }}
    >
        <FontAwesomeIcon
          icon={search === '' ? faSearch: faAngleDown}
          style={{
            position: "absolute",
            top: "10px",
            right: "8px",
            color: `${search === '' ? '#aaa': 'black'}`,
            fontSize: "12px",
          }}
        />

  {/* Small div to display input value */}
  {search && (
    <div
      style={{
        position: "absolute",
        top: "50%",
        left: "8px", // Adjust as needed to fit inside the input
        transform: "translateY(-50%)",
        background: "#C72C88",
        color: "white",
        padding: "4px 8px",
        fontSize: "12px",
        borderRadius: "4px",
        whiteSpace: "nowrap", // Prevent text from wrapping
      }}
    >
      <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radio.svg" height={10} alt="" /> {search}
    </div>
  )}
      <input
        type="text"
        name={`${field.name}-${index}`}                              
        placeholder="Search Option"
        value={search}
        onFocus={() => handleFocus(`${field.id}-${index}`)}
        onClick={() => setIsOpen(!isOpen)}
        onChange={(e) => setSearch(e.target.value)}
        required
        style={{
          padding: "8px 8px",
          borderRadius: "4px",
          border: `1px solid ${
            isOpen ? "#C72C88" : "#ccc"
          }`,
          width: "96%",
          fontSize: "small",
          outline: "none",
        }}
      />
      {isOpen && (
        <ul  className="scrollable-content"
          style={{
            listStyle: "none",
            padding: 0,
            zIndex: '1',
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
          {options
            .map((optionn) => (
              <li
                key={optionn}                
                style={{
                    fontSize: 'small',
                  padding: "8px",
                  cursor: "pointer",
                  borderBottom: "1px solid #eee",
                }}
              >
                <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <span>{optionn}</span> <CustomRadio onClick={() => {
                  setSearch(optionn);
                  handleChange(`${field.name}-${field.uniqueId}`, optionn); // Update formData with selected option

                //   setIsOpen(false);
                }}>
            <input type="radio" name='radioButton' checked={search===optionn} value={optionn} />
            <span />
          </CustomRadio>
                </div>
              </li>
            ))}
            {field.choices && showInput && (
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
                onChange={(e) => setNewOption(e.target.value)}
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
            fontSize : 'small',
          }}
        >
          + Add New Option
        </li>
          }
          
        </ul>
      )}
    </div>
  );
};

export default RadioButtonDropdown;