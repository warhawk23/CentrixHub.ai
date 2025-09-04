import React, { useState } from 'react';
import styled from 'styled-components';

const DescriptionDiv = styled.div`
  font-size: smaller;
  margin: 8px 0px;
  width: 100%;
  position: relative;
  display: flex;
  align-items: center;
  border-bottom: 1px solid lightgrey;
  padding-bottom: 6px;
`;

const Options = styled.div`
  width: 100%;
  margin: 8px 0px;
  outline: none;
  font-size: small;
  border: 1px solid lightgrey;
`;
const OptionsDiv = styled.div`
font-size : small;
margin-top: 28px;
`;

const Tab = styled.span`
  font-size: small;
  padding: 0px 8px 4px 8px;
  cursor: pointer;
  position: relative;
  color : ${({active})=> active ? 'black' : 'grey'}
`;

const Slider = styled.div`
  position: absolute;
  bottom: 0;
  left: ${({ position }) => position};
  height: 4px;
  width: 68px;
  background-color: #10898f;
  border-radius: 3px;
  transition: left 0.3s ease-in-out;
`;
const OptionText = styled.div`
padding: 10px 14px;
display : flex;
justify-content: space-between;
`;

const TitleDiv= styled.div`
font-size: small;
width : 100%;
padding-left: 24px;
`;
const TitleInput = styled.div`
width : 90%;
height: 40px;
    padding-left: 10px;
    background : white;
margin: 8px 0px;
outline : none;
border : 1px solid lightgrey;
border-radius : 6px;
&::placeholder{
color: lightgrey;
};
`;

const CustomCheckbox = styled.label`
  margin-right : -4px;
  display: inline-flex;
  align-items: center;
  cursor: pointer;
  position: relative;

  input[type="checkbox"] {
    opacity: 0;
    position: absolute;
    cursor: pointer;
  }

  span {
    width: 10px;
    height: 10px;
    display: inline-block;
    border: 1px solid lightgray;
    position: relative;
    border-radius: 2px;
    transition: background-color 0.3s ease, border-color 0.3s ease;

    &:after {
      content: "✔";
      position: absolute;
      top: 40%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 8px;
      color: white;
      opacity: 0; /* Hidden by default */
      transition: opacity 0.3s ease;
    }
  }

  input[type="checkbox"]:checked + span {
    border-color: #10898f;
    background-color: #10898f;

    &:after {
      opacity: 1; /* Show the tick when checked */
    }
  }
`;
const FieldText= styled.div`
font-size: small;
`;
const FieldIcon= styled.img`
height: 16px;
margin: 0px 4px 0px 8px;
`;
const FieldWrap=styled.div`
display: flex;
align-items : center;
justify-content: space-between;
margin-top: 16px;
`;

const SocialPopup = ({sociall, requireSocial,setRequireSocial}) => {
  const [hideShow, setHideShow] = useState('settings');

  const handlePreview = () => {
    setHideShow('preview');
  };

  const handleSettings = () => {
    setHideShow('settings');
  };

  return (
    <>
      <DescriptionDiv>
        <Tab onClick={handleSettings} active={hideShow === 'settings'}>Settings</Tab>
        <Tab onClick={handlePreview} active={hideShow === 'preview'} style={{ marginLeft: '14px' }}>
          Preview
        </Tab>
        <Slider position={hideShow === 'settings' ? '0px' : '76px'} />
      </DescriptionDiv>
      {hideShow === 'settings'? (
        <>
      <OptionsDiv>
        Display Fields
      </OptionsDiv>
      <FieldWrap>
        <div style={{display:'flex'}}><CustomCheckbox>
            
            <input type="checkbox" />
            <span style={{width: 13+'px', height: 13+'px'}} />
          </CustomCheckbox>
            
          <FieldIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/facebookIcon.svg" alt="facebook" />
          <FieldText>Facebook</FieldText></div>
          <div style={{display:'flex'}}><CustomCheckbox>
            <input type="checkbox" />
            <span style={{width: 13+'px', height: 13+'px'}} />
          </CustomCheckbox>
          <FieldIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/instaIcon.svg" alt="facebook" />
          <FieldText>Instagram</FieldText></div>
          <div style={{display:'flex'}}><CustomCheckbox>
            
            <input type="checkbox" />
            <span style={{width: 13+'px', height: 13+'px'}}/>
          </CustomCheckbox>
          <FieldIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/linkedinIcon.svg"  alt="facebook" />
          <FieldText>LinkedIn</FieldText></div>
          </FieldWrap>
      <FieldWrap >
        <div style={{display:'flex'}}><CustomCheckbox>
            
            <input type="checkbox" />
            <span style={{width: 13+'px', height: 13+'px'}} />
          </CustomCheckbox>
          <FieldIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whatsappIcon.svg" alt="facebook" />
          <FieldText>WhatsApp</FieldText></div>
          <div style={{display:'flex', width: 102+'px'}}><CustomCheckbox>
            
            <input type="checkbox" />
            <span style={{width: 13+'px', height: 13+'px'}}/>
          </CustomCheckbox>
          <FieldIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/twitterIcon.svg"  alt="facebook" />
          <FieldText>Twitter</FieldText></div>
          <div style={{display:'flex', width: 88+'px'}}><CustomCheckbox>
            
            <input type="checkbox" />
            <span style={{width: 13+'px', height: 13+'px'}}/>
          </CustomCheckbox>
          <FieldIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/pinterestIcon.svg"  alt="facebook" />
          <FieldText>Pinterest</FieldText></div>
          </FieldWrap>
      <OptionsDiv>
        Options
      </OptionsDiv>
      <Options >
      <OptionText>
        <div>Require an entry in this field</div>
        <CustomCheckbox>
            <input type="checkbox" checked={requireSocial} onClick={()=>setRequireSocial(!requireSocial)} />
            <span />
          </CustomCheckbox>
      </OptionText>
      </Options>
        </>
      ): (
        <>
        <div style={{background: '#F3F3F3', height: 114+'px' , width: 100+'%',borderRadius: 6+'px' , display: 'flex', justifyContent:'center', flexDirection:'column', alignItems: 'center',marginTop: 16+'px'}}>
        <TitleDiv> {sociall}</TitleDiv>
        <div style={{fontSize: 'x-small', color: '#C72C88', marginRight: -280+'px'}}>{requireSocial? '*required' :''}</div>
        <TitleInput  style={{textAlign: 'center', fontSize:'small', display:'flex', alignItems: 'center', justifyContent:'center'}} >
        <div>
            <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/facebookIcon.svg" height={23} alt="facebook" style={{paddingRight: 8+'px'}} />
            <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/instaIcon.svg" height={23} alt="insta" style={{paddingRight: 8+'px'}} />
            <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/whatsappIcon.svg" height={23} alt="whatsapp" style={{paddingRight: 8+'px'}} />
            <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/linkedinIcon.svg" height={23} alt="linkedin" style={{paddingRight: 8+'px'}}/>
            <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/twitterIcon.svg" height={23} alt="twitter" style={{paddingRight: 8+'px'}} />
            <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/pinterestIcon.svg"  height={23} alt="pinterest" />
            </div></TitleInput>
        </div>
        </>
      )}
      

    </>
  );
};

export default SocialPopup;
