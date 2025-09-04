import { faAngleDown, faSearch, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import "./ModalStyles.css";

const MenuBarDropdown = ({ field, index, handleFocus, handleChange }) => {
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
    <div style={{ position: "relative", width: "89%" }}>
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
          color: `${isOpen ? "black" : "#C72C88"}`,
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
            zIndex: "1",
            padding: 0,
            margin: 0,
            border: "1px solid #ccc",
            borderRadius: "6px",
            backgroundColor: "#fff",
            position: "absolute",
            width: "100%",
            zIndex: 10,
            maxHeight: "150px",
            overflowY: "auto",
            boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          }}
        >
          {options
            .filter((optionn) =>
              optionn.toLowerCase().includes(search.toLowerCase())
            )
            .map((optionn) => (
              <li
                key={optionn}
                onClick={() => {
                  setSearch(optionn); // Set selected option in the input
                  setIsOpen(false);
                  handleChange(`${field.name}-${field.uniqueId}`, optionn); // Update formData with selected option
                }}
                style={{
                  fontSize: "small",
                  padding: "8px",
                  cursor: "pointer",
                  borderBottom: "1px solid #eee",
                }}
              >
                {optionn}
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
                onClick={() => {
                  setShowInput(!showInput);
                }}
                style={{
                  padding: "5px 8px",
                  border: "none",
                  marginLeft: 10 + "px",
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
            color: "#C72C88",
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

export default MenuBarDropdown;

