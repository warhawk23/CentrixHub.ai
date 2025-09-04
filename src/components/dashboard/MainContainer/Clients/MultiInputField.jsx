import React, { useState } from "react";

const MultiInputField = ({ field, focus, handleFocus, index, handleChange }) => {
  const [values, setValues] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const handleAddValue = (e) => {
    if (e.key === "Enter" && inputValue.trim() !== "") {
      if (!values.includes(inputValue.trim())) {
        const newValues = [...values, inputValue.trim()];
        setValues(newValues);
        handleChange(`${field.name}-${field.uniqueId}`, newValues); // Update formData state
        setInputValue(""); // Clear input after adding
      }
    }
  };

  const handleRemoveValue = (valueToRemove) => {
    const newValues = values.filter((value) => value !== valueToRemove);
    setValues(newValues);
    handleChange(`${field.name}-${field.uniqueId}`, newValues); // Update formData state
  };

  return (
    <div
      style={{
        border: `1px solid ${
          `${field.id}-${index}` === focus ? "#C72C88" : "#ccc"
        }`,
        borderRadius: "4px",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        width: "88.5%",
        fontSize: "small",
      }}
      onClick={() => handleFocus(`${field.id}-${index}`)}
    >
      {/* Render Added Values */}
      {values.map((value, idx) => (
        <span
          key={idx}
          style={{
            backgroundColor: "#C72C88", // Pink background
            padding: "4px 8px",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            margin: "4px",
            fontSize: "small",
            color: "white",
          }}
        >
          {value}
          <button
            onClick={() => handleRemoveValue(value)}
            style={{
              marginLeft: "8px",
              border: "none",
              backgroundColor: "transparent",
              cursor: "pointer",
              fontSize: "small",
              color: "white", // Cross icon color
            }}
          >
            ✖
          </button>
        </span>
      ))}

      {/* Input for Adding Values */}
      <input
        type="text"
        name={`${field.name}-${index}`}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleAddValue}
        placeholder="Add values"
        style={{
          flex: 1,
          border: "none",
          outline: "none",
          padding: "8px",
          fontSize: "small",
          width: "22px",
        }}
      />
    </div>
  );
};

export default MultiInputField;
