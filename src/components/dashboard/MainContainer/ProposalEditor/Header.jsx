import React, { useState } from "react";
import styled from "styled-components";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import ShareModal from "./ShareModal";
import { Link } from "react-router-dom"; 
const HeaderOuterContainer = styled.div`
  display: flex;
  margin: 0px;
  width: 100%;
  flex-direction: column;
`;

const TopHeader = styled.div`
  display: flex;
  align-items: center;
  background: linear-gradient(90deg, #39c3ca, #10898f);
  padding: 5px 15px;
  color: white;
`;

const Logo = styled.img`
  height: 35px;
  width: auto;
`;

const BottomHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: white;
  padding: 5px 20px;
`;

const Title = styled.div`
  font-size: 1.25rem;
  display: flex;
  align-items: center;
  font-weight: 600;
  color: #333;
  gap: 15px;
`;

const ButtonContainer = styled.div`
  display: flex;
  gap: 2px;
`;

const Button = styled.button`
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 5px 15px;
  font-size: 0.9rem;
  cursor: pointer;
  color: white;

  &.share {
    background-color: #10898f;
    color: white;
    border: 1px solid #10898f;

    &:hover {
      background-color: white;
      color: #10898f;
    }
  }

  &:nth-child(1) {
    border: 1px solid #c72c88;
    background-color: white;
    color: #c72c88;
    &:hover {
      background-color: #c72c88;
      color: white;
    }
  }

  &:nth-child(2) {
    background-color: #c72c88;
    &:hover {
      background-color: white;
      color: #c72c88;
    }
  }

  &:nth-child(3) {
    border: 1px solid #10898f;
    background-color: white;
    display: flex;
    align-items: center;
    color: #10898f;
    &:hover {
      background-color: #10898f;
      color: white;
    }
  }

  &:nth-child(4) {
    border: 1px solid #10898f;
    background-color: white;
    color: #10898f;
    &:hover {
      background-color: #10898f;
      color: white;
    }
  }

`;



const LeftArrow = styled.img`
  height: 14px;
  width: auto;
  cursor: pointer;
`;
const Comment = styled.img`
  height: 16px;
  width: auto;
  margin: 0px 6px 0px 0px;
  cursor: pointer;
`;

const Header = ({openModal}) => {
  const [toggleShareModal,setToggleShareModel]=useState(false);
  const onClose=()=>{
    setToggleShareModel(false);
  }

  return (<>
    {
      toggleShareModal && <ShareModal show={toggleShareModal} onClose={onClose} />
    }
    <HeaderOuterContainer>
      <TopHeader>
        <Logo src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Centrix_Logo.svg" alt="Centrixhub Logo" />
      </TopHeader>
      <BottomHeader>
        <Title>
          <LeftArrow src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/LeftArrowIcon.svg" alt="Back" />
          New Document
        </Title>
        <ButtonContainer>
          <Button>Help</Button>
          <Button onClick={()=>openModal()}>Collaborate</Button>
          <Button>
            <Comment src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CommentIcon.svg" alt="CommentIcon" />
            Comments
          </Button>
          <Link to='/proposal/analytics'>
          <Button>Analytics</Button>
          </Link>
          <Button className="share" onClick={()=>setToggleShareModel(true)}>Share</Button>
        </ButtonContainer>
      </BottomHeader>
    </HeaderOuterContainer>
    </>
  );
};

export default Header;
