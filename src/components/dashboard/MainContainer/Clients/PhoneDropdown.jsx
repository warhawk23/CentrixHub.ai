import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faSearch, faTrash } from "@fortawesome/free-solid-svg-icons";

const PhoneDropdown = ({ field, focus, handleFocus, index, handleChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [phones, setPhones] = useState(["+92 YYY YYYYYYY", "+92 YYY YYYYYYY", "+92 YYY YYYYYYY", "+92 YYY YYYYYYY"]);
  const [newPhone, setNewPhone] = useState(""); // State for the new phone input
  const [showInput, setShowInput] = useState(false); // Toggle input visibility

  const handleAddPhone = () => {
    if (newPhone.trim() !== "" && !phones.includes(newPhone)) {
      const updatedPhones = [...phones, newPhone];
      setPhones(updatedPhones);
      setNewPhone(""); // Clear input after adding
      handleChange(`${field.name}-${field.uniqueId}`, updatedPhones); // Update formData state
      setShowInput(false); // Hide input field
    }
  };

  const handleSelectPhone = (phone) => {
    setSearch(phone); // Set selected phone in the input
    setIsOpen(false); // Close the dropdown
    handleChange(`${field.name}-${field.uniqueId}`, phone); // Update formData state
  };

  return (
    <div
      style={{ position: "relative", width: "89%" }}
      onClick={() => handleFocus(`${field.id}-${index}`)}
    >
      {/* Input Field */}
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
        placeholder="Search Phone"
        value={search}
        onClick={() => {
          setIsOpen(!isOpen);
          handleFocus(`${field.id}-${index}`); // Update focus on click
        }}
        onChange={(e) => setSearch(e.target.value)}
        required
        style={{
          padding: "8px 8px",
          borderRadius: "4px",
          border: `1px solid ${
            `${field.id}-${index}` === focus ? "#C72C88" : "#ccc"
          }`,
          width: "96%",
          fontSize: "small",
          outline: "none",
          cursor: "pointer",
        }}
      />

      {/* Dropdown List */}
      {isOpen && (
        <ul
          className="scrollable-content"
          style={{
            listStyle: "none",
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
          {/* Phone Options */}
          {phones
            .filter((phone) => phone.toLowerCase().includes(search.toLowerCase()))
            .map((phone) => (
              <li
                key={phone}
                onClick={() => handleSelectPhone(phone)}
                style={{
                  fontSize: "small",
                  padding: "8px",
                  cursor: "pointer",
                  borderBottom: "1px solid #eee",
                }}
              >
                {phone}
              </li>
            ))}

          {/* Input for Adding New Phone */}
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
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="Enter new phone"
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
                onClick={handleAddPhone}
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
                onClick={() => setShowInput(!showInput)}
                style={{
                  padding: "5px 8px",
                  border: "none",
                  marginLeft: "10px",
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

          {/* Option to Show Add Input */}
          <li
            onClick={() => setShowInput(true)}
            style={{
              padding: "8px",
              cursor: "pointer",
              color: "#10898F",
              fontSize: "small",
            }}
          >
            + Add New Phone
          </li>
        </ul>
      )}
    </div>
  );
};

export default PhoneDropdown;
