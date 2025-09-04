import styled, { createGlobalStyle } from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
export const Icondiv = styled.div`
  background-color: red;
  position: relative;
  top: -17px;
`;

export const Crossimage = styled.img`
  width: 15.91px;
  height: 15.91px;
  float: right;
`;

export const FormContainer = styled.div`
font-family : 'Roboto';
  margin-top: 1.5rem;
  padding:  1rem 2rem 2rem 2rem ;
  border-radius: 8px;
  background-color: #fff;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 900px;
  max-height:80vh;
  overflow-y: auto;
  min-height: 1000px
  margin: 0 auto;
  
  `;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
`;
export const FormTitle = styled.div`
  font-size: 1rem;
  font-weight: bold;
  margin: 0;
  height: 22px;
  display: flex;
  margin-top: 4px;
`;
export const FieldsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(
    auto-fit,
    minmax(300px, 1fr)
  ); /* Adjust column width */
  gap: 2px; /* Add spacing between fields */
  list-style-type: none;
  padding: 0;
`;
export const ClienComp = styled.button`
  outline: none;
  border: 1px solid #10898f;
  color: white;
  height: 32px;
  background: #10898f;
  border-radius: 6px;
  font-size: smaller;
  margin-left: 8px;
  cursor: pointer;
  width: 64px;
  font-size: small;
`;
export const Icons = styled.img`
  margin-right: 16px;
  height: 12px;
  width: 14px;
`;
export const BarIcon = styled(FontAwesomeIcon)`
  margin-right: 16px;
  height: 12px;
  width: 14px;
  color: lightgray;
`;

export const DraggableField = styled.div`
  display: flex;
  flex-direction: column;
  position: relative; /* Needed to position the icon */
  margin-bottom: 16px; /* Add spacing between fields */

  &:hover .ellipsis-icon {
    visibility: visible; /* Show the icon on hover */
  }
  &:hover .arrow-icon {
    visibility: visible; /* Show the icon on hover */
  }
`;
export const EllipsisIcon = styled(FontAwesomeIcon)`
  visibility: hidden; /* Initially hidden */
  position: absolute;
  top: 0px; /* Adjust position */
  right: 60px;
  color: lightgray;
  font-size: 1rem;
  cursor: pointer;
`;
export const ArrowUpDown = styled(FontAwesomeIcon)`
  visibility: hidden; /* Initially hidden */
  position: absolute;
  top: 6px; /* Adjust position */
  left: -20px;
  color: lightgray;
  font-size: 10px;
  cursor: pointer;
`;
export const CloseButtonWrapper = styled.button`
  width: 10%;
  background: none;
  border: none;
  color: grey;
`;
export const CloseButton = styled.button`
  position: absolute;
  top: 0.3rem;
  right: 13rem;
  background: none;
  border: none;
  color: black;
  font-size: 1.5rem;
  cursor: pointer;
  margin-bottom: 10px;
  &:hover {
    color: black;
  }
`;
export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100000;
  
`;
export const ModalContent = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 30px;
  text-align: center;
  width: 600px;
  height: 400px;
  z-index: 10000;
`;


export const ModalButton = styled.button`
  margin: 0.5rem;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  &:hover {
    opacity: 0.8;
  }
`;
export const SaveButton = styled(ModalButton)`
  background: white;
  color: #10898f;
  border: 1px solid #10898f;
  background-color: white;
  padding: 8px 35px;
  border-radius: 6px;
  width: 165px;
  height: 37px;
`;
export const DiscardButton = styled(ModalButton)`
  border: 1px solid #f44336;
  background-color: white;
  padding: 8px 35px;
  color: #f44336;
  width: 165px;
  height: 37px;
  border-radius: 6px;
`;
export const SuccessModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
`;
export const SuccessModalContent = styled.div`
  background: white;
  padding: 2rem;
  border-radius: 30px;
  text-align: center;
  width: 600px;
  height: 320px;
  z-index: 1000;
  
`;
export const SuccessButton = styled.button`
  margin: 0.5rem;
  padding: 0.5rem 1rem;
  border: 1px solid;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
  &:hover {
    opacity: 0.8;
  }
`;
export const ConfirmButton = styled(SuccessButton)`
  background: white;
  color: #10898f;
  border: 1px solid #10898f;
  background-color: white;
  padding: 8px 35px;
  width: 165px;
  height: 37px;
  border-radius: 6px;
  position: relative;
  bottom: 0px;
`;
export const AddFieldModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 10; /* Make sure it's above other components */
`;
export const AddFieldModalContent = styled.div`
  background: white;
  width: 55%; /* Adjusted width */; /* Adjusted height */
  height: 83vh;
  padding: 10px 30px; /* Increased padding */
  border-radius: 10px;
  box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
  position: relative;
  border: 1px solid #eaeaea; /* Add subtle border for better visibility */
  overflow-y: auto;
`;

export const ModalTitle = styled.div`
  font-size: 24px;
  color: #333; /* Darker text */
  margin-bottom: 5px;
  margin-top: 20px;
  font-weight: 400;
`;
export const FieldGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 buttons per row */
  gap: 20px; /* Increased gap */
  padding: 20px 0; /* Add padding around the grid */
`;

export const FieldIcon = styled.div`
  color: white; /* Match the text color */
`;
export const SectionWrapper = styled.div`
  margin-bottom: 1.3rem;
`;
export const GlobalStyle = createGlobalStyle`
.flag-dropdown {
    background-color: white !important;
  }
`;
export const CustomLabel = styled.div`
  font-size: x-large;
  font-weight: 400;
  text-align: center;
`;
export const TitleDiv = styled.div`
  font-size: smaller;
  margin: 16px 0px 0px 0px;
  width: 100%;
`;
export const TitleInput = styled.input`
  width: 97%;
  height: 40px;
  padding-left: 10px;
  margin: 8px 0px;
  outline: none;
  border: 1px solid lightgrey;
  border-radius: 6px;
`;
export const DescriptionInput = styled.input`
  width: 97%;
  margin: 8px 0px;
  padding-left: 10px;
  border-radius: 6px;
  height: 40px;
  outline: none;
  border: 1px solid lightgrey;
`;
export const RadioOptions = styled.input`
  width: 87%;
  margin: 4px 0px;
  padding-left: 10px;
  border-radius: 6px;
  height: 40px;
  outline: none;
  border: 1px solid lightgrey;
`;
export const DescriptionDiv = styled.div`
  font-size: smaller;
  margin: 8px 0px;
  width: 100%;
`;
export const WarningTxt = styled.div`
  color: #c72c88;
  font-size: small;
  margin: 8px 0px;
`;
export const ClosePopup = styled.img`
  height: 12px;
  background: lightgrey;
  padding: 6px;
  border-radius: 32px;
  background: #f3f2f2;
  cursor: pointer;
`;

export const Mydiv = styled.div`
  background-color: white;
  margin-top: 45px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

export const Warningicon = styled.img`
  width: 81.99px;
  height: 77.52px;
`;

export const Warningheading = styled.h1`
  width: 180px;
  height: 48px;
  font-family: "Roboto";
  font-weight: 700;
  font-size: 32px;
  line-height: 48px;
  color: #ff1414;
  position: relative;
  top: 10px;
`;

export const Unsavedchanges = styled.h2`
  width: 545px;
  height: 29px;
  font-family: 700;
  font-size: 16px;
  line-height: 24px;
  position: relative;
  top: -10px;
  left: 35px;
  
`;

export const Mypara = styled.p`
  width: 760px;
  height: 21px;
  font-family: "Roboto";
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
  position: relative;
  bottom: 22px;
  left: -80px;
`;
export const Anotherdiv = styled.div`
  background-color: white;
  margin-top: -38px;
`;

export const Congratsdiv = styled.div`
  background-color: white;
  margin-top: 50px;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Congratsimg = styled.img`
  width: 81.99px;
  height: 77.52px;
`;

export const Congratsheading = styled.h2`
  width: 180px;
  height: 48px;
  font-family: "Roboto";
  font-weight: 700;
  font-size: 32px;
  line-height: 48px;
  color: #10898f;
`;

export const Addednew = styled.h5`
  width: 545px;
  height: 29px;
  font-family: "Roboto";
  font-weight: 700;
  font-size: 16px;
  line-height: 24px;
  position: relative;
  top: -20px;
  left: 35px;
`;

export const Clientpara = styled.p`
  width: 760px;
  height: 21px;
  font-family: "Roboto";
  font-weight: 400;
  font-size: 14px;
  line-height: 21px;
  position: relative;
  bottom: 46px;
  left: -78px;
  
`;

export const NewbuttonDiv = styled.div`
  background-color: white;
  margin-top: -80px;
`;

export const ShowEllipsisPopup = styled.div`
  position: absolute;
  z-index: 1;
  top: 20px;
  right: 60px;
`;

export const CancelButton = styled(SuccessButton)`
  border: 1px solid #f44336;
  background-color: white;
  padding: 8px 35px;
  color: #f44336;
`;
export const CrossIcon = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 5px 10px 10px 10px;
`;
