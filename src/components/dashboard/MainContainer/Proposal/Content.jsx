import React, { useState } from 'react'
import SearchField from '../Dashboard/SearchField';
import styled from 'styled-components';
import { FaSearch } from "react-icons/fa";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight, faChevronUp } from '@fortawesome/free-solid-svg-icons';
import { styled as muiStyled } from '@mui/system'; // Import styled from Material-UI
import Table from './Table'
import { Button } from '@mui/material';
import Proposals from './Proposals';
import TemplateForm from './TemplateForm';

const NavbarDiv = styled.div`
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #f2f4f7;
  height: 12vh;
  margin-right: 10px;
`;
const ContentContainer = styled.div`
  font-family: "Roboto";
`;
const NavbarTxt = styled.p`
font-weight: 500;
font-size: 14px;
`;
const SearchWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0.7rem 1rem; /* Equivalent to px-1 py-1 */
  gap: 1rem; /* Equivalent to space-x-4 */
  background: white;
  border: 1px solid #D4D4D4;
  border-radius: 6px; 
  height : 6px;
`;

const SearchInput = styled.input`
  flex-grow: 1;
  color: rgba(55, 65, 81, 1); /* Dark gray text color */
  background: transparent;
  border: none; /* No border */
  outline: none; /* Remove outline */
  &::placeholder {
    color: #D4D4D4; /* Placeholder color */
  }
`;
const TemplateCol =styled.div`
width: 67%;
`;
const TemplateCol2= styled.div`
width: 26%;
padding: 4px 16px 0px 16px;
margin-right : 16px;
font-size: small;
border-radius: 6px;
box-shadow: 1px 0px 10.9px -5px #0000004D;
`;
const ImageWrapper = styled.div`
margin-top : 18px;
display : flex;
justify-content: space-between;
`;
const TemplateTxt= styled.div`
font-size: x-small;
width : 88px;
text-align : center;
font-weight : 450;
padding-top : 4px;
`;
const Col2Txt= styled.div`
font-weight : bold;

`;
const StyledButton = muiStyled(Button)`
  width: 98%;
  background-color: #10898f;
  color: #fff;
  text-transform: none;
  margin-top: 16px;

  &:hover {
    background-color: #0c6c6e; // Slightly darker shade for hover effect
  }
`;
const Images= styled.img`
height: 100px;
cursor: pointer;
`;
const Overlay = styled.div`
position: fixed;
top: 0;
left: 0;
width: 100%;
height: 100%;
background: rgba(0, 0, 0, 0.5);
display: flex;
align-items: center;
justify-content: center;
`;

const Content = () => {
  const [showForm, setShowForm] = useState(false)
  return (
    <>
      <ContentContainer>
      <NavbarDiv>
        <h3>Proposals</h3>
        <SearchField />
      </NavbarDiv>
      <NavbarTxt>Choose a template to create a document, or begin with a blank one.</NavbarTxt>
      <div style={{display: 'flex', justifyContent: 'space-between'}}>
      <TemplateCol>
      <SearchWrapper>
              <FaSearch style={{ color: "#D4D4D4" }} />
              <SearchInput type="text" placeholder="Search Templates" />
            </SearchWrapper>
            <ImageWrapper >
              <div onClick={()=> setShowForm(true)}>
              <Images src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Blank.svg" alt="blank" />
              <TemplateTxt>Blank Document</TemplateTxt>
              </div>
              <div  onClick={()=> setShowForm(true)}>
              <Images src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Sales+proposal.svg" alt="blank" />
              <TemplateTxt>Sales Proposal Template</TemplateTxt>
              </div>
              <div onClick={()=> setShowForm(true)}>
              <Images src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Sales+receipt.svg" alt="blank" />
              <TemplateTxt>Sales Receipt Template</TemplateTxt>
              </div>
              <div onClick={()=> setShowForm(true)}>
              <Images src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Sales+commission.svg" alt="blank" />
              <TemplateTxt style={{width:'94px', marginLeft:'-5px'}} >Sales Comission Agreement Template</TemplateTxt>
              </div>
              <div onClick={()=> setShowForm(true)}>
              <Images src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Advanced+sales+qoute.svg" alt="blank" />
              <TemplateTxt>Advanced Sales Quote Template</TemplateTxt>
              </div>
              <div onClick={()=> setShowForm(true)}>
              <Images src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Advanced+sales+qoute.svg" alt="blank" />
              <TemplateTxt>View templates</TemplateTxt>
              </div>
            </ImageWrapper>
      </TemplateCol>
      <TemplateCol2 >
      <Col2Txt style={{paddingTop: '20px'}}>Learn more about</Col2Txt>
      <div style={{display:'flex', justifyContent: 'space-between'}}>
      <Col2Txt>Centrixhub in simple steps</Col2Txt>
      <div style={{fontSize:'x-small'}}>
      <FontAwesomeIcon icon={faChevronLeft}/>
      <FontAwesomeIcon icon={faChevronRight} style={{paddingLeft: '12px'}}/>
      </div>
      </div>
      <div style={{display:'flex', marginTop: '16px'}}>
        <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/2.svg" style={{paddingRight: '12px'}} alt="icon 2" />
      <div>
      <div style={{fontWeight: '450'}}>Create document from a template</div>
      <div style={{color: '#697484'}}>How to build proposal templates</div>
      </div>
      </div>
      <StyledButton  size="small">Explore Now</StyledButton>
      </TemplateCol2>
      </div>
      <div style={{display:'flex', justifyContent:'space-between'}}>
      <div style={{width:'75%'}}><Table/></div>
      <div style={{width: '22%', marginRight: '16px' }}><Proposals/></div>
      </div>
      </ContentContainer>
      {showForm && (
        <Overlay>
          <TemplateForm setShowForm={setShowForm}/>
        </Overlay>
      )}
    </>
  )
}

export default Content
