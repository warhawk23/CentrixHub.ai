// Modal.js
import zIndex from '@mui/material/styles/zIndex';
import './ModalStyles.css'
export const CustomizationModalOverlay = ({ children }) => (
  <div style={overlayStyle}>{children}</div>
);

export const CustomizationModalContent = ({ children }) => (
  <div style={modalContentStyle} className="scrollable-content">{children}</div>
);

// Example styles for the modal
const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  zIndex: "100000"
};

const modalContentStyle = {
  backgroundColor: "white",
  padding: "26px",
  borderRadius: "8px",
  width: "30%",
  overflowY : "auto",
  height : "74vh",
  zIndex: 1000,
  maxHeight: "730px", // Optional: Set a max height
  position: "fixed", // Keeps the modal fixed in place
  top: "50%", // Center from the top
  left: "50%", // Center from the left
  transform: "translate(-50%, -50%)", // Center the modal
  boxShadow: "0 4px 10px rgba(0, 0, 0, 0.1)"
     
};
