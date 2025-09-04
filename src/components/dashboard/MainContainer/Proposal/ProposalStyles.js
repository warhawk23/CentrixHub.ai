import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Button } from "@mui/material";
import { fontFamily, styled as muiStyled } from '@mui/system'; // Import styled from Material-UI
import styled from "styled-components";



export const TryAgainButton = styled.button `

font-family: 'Roboto';
background-color: #EBEBEB;
width: 7vw;
height: 6vh;
border-radius: 4px;
font-weight: 500;
font-size: 12px;
line-height: 18.75px;
color: #576272;
border: none;

`



export const FormDiv = styled.div`
  background: white;
  width: 700px;
  height: 420px;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  z-index: 1000;
  padding: 20px;
  font-family: Roboto;
`;

export const PinkLine = styled.div`
  height: 8px;
  background-color: #C72C88;
  border-radius: 4px 4px 0 0;
  margin: -20px -20px 20px -20px;
`;

export const Header = styled.div`
  display: flex;
  justify-content: center;
    margin-bottom: 6px;
    padding-top : 10px;
`;
export const Header2 = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
`;
export const Header3 = styled.div`
  display: flex;
  justify-content: center;
  flex-direction: column ;
  align-items : center;
    margin-bottom: 6px;
    padding-top : 8px;
.recipient-div {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0px 6px;
  border: 1px solid #697484;
  border-radius: 4px;
  cursor: pointer;
    color: #697484;

}

.left-section {
  display: flex;
  align-items: center;
  gap: 8px; /* Space between icon and text */
  font-size: 12px;
  padding-right: 6px;
}

.user-icon {
  width: 16px;
  height: 16px;

}

.dropdown-icon {
  width: 14px;
  height: 14px;
  text-align: center;
  padding-left: 6px;
}
  .right-section{
border-left: 1px solid #697484;
padding: 2px 0px 2px 0px;
  }
`;

export const Title = styled.h1`
  font-size: 26px;
  color: #333;
  margin: 0;
`;
export const Title2 = styled.p`
  font-size: small;
  color: #697484;
  margin: 0;
`;

export const StepRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  margin-top: 40px;
`;

export const Step = styled.div`

  margin: 0 20px;
`;


export const StepLabel = styled.label`
  font-size: 14px;
  color: ${(props) => (props.checked ? "#10898f" : "#697484")};
  font-weight: 450;
`;

export const SearchRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  margin-top: 30px;
`;

export const SearchWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0.7rem 1rem; /* Equivalent to px-1 py-1 */
  background: white;
  border: 1px solid #697077;
  border-radius: 6px; 
  height : 6px;
`;

export const SearchInput = styled.input`
  flex-grow: 1;
  color: rgba(55, 65, 81, 1); /* Dark gray text color */
  background: transparent;
  border: none; /* No border */
  outline: none; /* Remove outline */
  padding: 10px;
  width : 23.5rem;
  &::placeholder {
    color: #697077; /* Placeholder color */
  }
`;
export const FileDrop = styled.div`
display: flex;
  padding: 4px 6px 4px 6px;
  border: 1px dashed #697077;
  border-radius: 4px;
  text-align: start;
  font-size: x-small;
  color: #10898f;
`;

export const TemplatesRow = styled.div`
    display: flex;
  justify-content: space-between;
  gap: 10px;
`;

export const TemplateCard = styled.img`

  font-size: 14px;
  color: #555;
  cursor: pointer;

  &:hover {
    border-color: #ff007f;
  }
`;

export const CustomRadio = styled.label`
  margin-right : 16px;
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
    border: 2px solid #797979;
    border-radius: 20px;
    position: relative;
    transition: background-color 0.3s ease, border-color 0.3s ease;

    &:before {
      content: "";
      position: absolute;
      top: 50%;
      left: 50%;
      width: 6px;
      height: 6px;
      background-color: white;
      transform: translate(-50%, -50%);
      border-radius: 6px;
      transition: background-color 0.3s ease;
    }
  }

  input[type="radio"]:checked + span {
    border-color: #10898f;
background-color: white;
    &:before {
      background-color: #10898f;
    }
  }
`;
export const ClosePopup = styled(FontAwesomeIcon)`
  height: 12px;
  padding: 4px 6px 4px 6px;
  border-radius: 86px;
  background: #f3f2f2;
  color: #10898f;
  cursor: pointer;
`;
export const TemplateTxt= styled.div`
font-size: x-small;
width : 100px;
text-align : center;
font-weight : 450;
padding-top : 4px;
`;
export const DocInput=styled.input`
width : 320px;
height: 20px;
margin-bottom: 12px;
padding: 6px;
font-size: 14px;
border-radius: 4px;
outline : none;
border: 1px solid #697074;
`;
export const DocName= styled.div`
font-weight: 401;
margin-bottom: 6px;
`;
export const StyledButton = muiStyled(Button)`
  width: 20%;
  background-color: #10898f;
  color: #fff;
  text-transform: none;
  margin-top: 26px;

  &:hover {
    background-color: #0c6c6e; // Slightly darker shade for hover effect
  }
`;
export const SkipTxt= styled.div`
font-size: small;
color: #10898f;
`;
export const Tablee = styled.table`
    border-collapse: collapse;
    width: 100%;
    margin-top: 26px;
    font-size: small;
    border: 1px solid #f2f4f7;
    font-family: Roboto;

    td {
      padding: 8px;
      text-align: center;
    }
    tr {
      border-bottom: 1px solid rgb(242, 244, 247);
    }
    thead {
      color: gray;
      background-color: rgb(238, 238, 238);
    }
    tbody {
      background: white;
    }
    .status {
      padding: 5px 10px;
      border-radius: 6px;
      font-size: 12px;
      background-color: #f2f4f7;
      color: #10898F;
      width: 12px;
    }
      .participants{
      display: flex;
      justify-content: center;
      }
    
  `;