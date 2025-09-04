import * as React from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Typography from "@mui/material/Typography";
import styled from "styled-components";
import { StepConnector } from "@mui/material";
import { styled as muiStyled } from "@mui/material/styles";

const steps = [
  { label: "New", color: "#10898f" },
  { label: "Contacted", color: "#C72C88" },
  { label: "In-progress", color: "#E39880" },
  { label: "Proposed", color: "#2CC7AB" },
  { label: "Negotiated", color: "#2C9BC7" },
  { label: "Deal", color: "#EBBE24" },
  { label: "Closed", color: "#FF1414" },
];
const Status = styled.button`
  width: 86px;
  color: #10898f;
  border-radius: 18px;
  background: rgb(248 248 248);
  font-size: 12px;
  padding-top: 2px;
  padding-bottom: 2px;
  cursor: pointer;
  margin-left: 12px;
  border: 1px solid
    ${(props) => {
      switch (props.status) {
        case "New":
          return "#10898f";
        case "Contacted":
          return "#C72C88";
        case "In-progress":
          return "#E39880";
        case "Proposed":
          return "#2CC7AB";
        case "Negotiated":
          return "#2C9BC7";
        case "Deal":
          return "#EBBE24";
        case "Closed":
          return "#FF1414";
        default:
          return "transparent"; // Default fallback color
      }
    }};
  color: ${(props) => {
    switch (props.status) {
      case "New":
        return "#10898f";
      case "Contacted":
        return "#C72C88";
      case "In-progress":
        return "#E39880";
      case "Proposed":
        return "#2CC7AB";
      case "Negotiated":
        return "#2C9BC7";
      case "Deal":
        return "#EBBE24";
      case "Closed":
        return "#FF1414";
      default:
        return "transparent"; // Default fallback color
    }
  }};
`;

const CustomConnector = muiStyled(StepConnector)(({ theme }) => ({
  [`& .MuiStepConnector-line`]: {
    borderColor: "#D8D8D8", // Default line color
    minHeight: "20px",
    marginTop: "4px",
  },
}));

export default function VerticalLinearStepper() {
  const [activeStep, setActiveStep] = React.useState(0);

  // const handleNext = () => {
  //   setActiveStep((prevStep) => (prevStep < steps.length - 1 ? prevStep + 1 : prevStep));
  // };

  // const handleBack = () => {
  //   setActiveStep((prevStep) => (prevStep > 0 ? prevStep - 1 : prevStep));
  // };

  return (
    <Box sx={{ maxWidth: 200 }}>
      <Stepper
        activeStep={activeStep}
        orientation="vertical"
        connector={<CustomConnector />}
        sx={{
          "& .MuiStepLabel-root": {
            marginBottom: "-12px", // Reduce label margin
          },
          "& .MuiStepConnector-root": {
            marginLeft: "7px",
            height: "20px", // Reduce label margin
          },
        }}
      >
        {steps.map((step, index) => (
          <Step key={step.label}>
            <StepLabel
              StepIconComponent={() => (
                <Box
                  sx={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor:
                      index === activeStep ? step.color : "transparent",
                    border: `2px solid ${step.color}`,
                  }}
                />
              )}
            >
              <Typography
                sx={{
                  color: step.color,
                  fontSize: "12px", // Smaller font size
                  fontWeight: index === activeStep ? "bold" : "normal", // Highlight active step
                }}
              >
                <Status status={step.label}>{step.label}</Status>
              </Typography>
            </StepLabel>
          </Step>
        ))}
      </Stepper>
      {/* <Box sx={{ mt: 2 }}>
        <button
          onClick={handleBack}
          disabled={activeStep === 0}
          style={{
            marginRight: 8,
            padding: '5px 10px',
            backgroundColor: '#ddd',
            border: 'none',
            borderRadius: 4,
            cursor: activeStep === 0 ? 'not-allowed' : 'pointer',
          }}
        >
          Back
        </button>
        <button
          onClick={handleNext}
          style={{
            padding: '5px 10px',
            backgroundColor: '#2196f3',
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
          }}
        >
          Next
        </button>
      </Box> */}
    </Box>
  );
}
