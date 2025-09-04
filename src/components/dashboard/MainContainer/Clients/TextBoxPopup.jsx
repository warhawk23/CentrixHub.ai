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
margin-top: 14px;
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
border-bottom : 1px solid lightgrey;
padding: 10px 14px;
display : flex;
justify-content: space-between;
`;
const WarningTxt= styled.div`
color : #C72C88;
font-size: 11px;
margin : 16px 0px 8px 0px ;
width: 100%;
`;
const DescriptionInput = styled.input`
  padding-left: 10px;
  border-radius: 6px;
  border: none;
  outline: none;
  &::placeholder {
    color: lightgrey;
  }
  
  // Hides increment/decrement arrows for number input fields
  &[type='number'] {
    -moz-appearance: textfield; /* For Firefox */
    -webkit-appearance: none; /* For Safari and Chrome */
    appearance: none; /* Standard */
  }
  
  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0; 
  }
`;

const CounterDiv= styled.div`
border-left : 1px solid lightgrey;
padding : 0px 7px;
height: 40px;
`;
const InputWrapper= styled.div`
display:flex;
justify-content: space-between; 
border : 1px solid lightgrey; 
border-radius: 6px;
 height: 40px;
 margin : 8px 0px 16px 0px ;
`;
const TitleDiv= styled.div`
font-size: small;
width : 100%;
padding-left: 24px;
`;
const TitleInput = styled.div`
background : white;
width : 90%;
height: 40px;
    padding-left: 10px;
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
const PreviewWrap= styled.div`
background: #F3F3F3; 
height: 114px;
 width: 100%;
 border-radius: 6px;
  display: flex;
justify-content: center; 
flex-direction: column;
 align-items: center;
 margin-top: 16px;
`;

const TextBoxPopup = ({texttBox,require,setRequire, setCharLimit, charLimit, handleTextBoxCount}) => {
  const [disable, setDisable] = useState(true)
  const [hideShow, setHideShow] = useState('settings');

  const handlePreview = () => {
    setHideShow('preview');
  };

  const handleSettings = () => {
    setHideShow('settings');
  };
  function handleDecrement(){
    if(!disable){
      setCharLimit((prev)=> prev-1);
    }
  }
  function handleIncrement(){
    if(!disable){
      setCharLimit(parseInt(charLimit+1));
      return;
    }
  }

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
        Options
      </OptionsDiv>
      <Options>
      <OptionText>
        <div>Require an entry in this field</div>
        <CustomCheckbox>
            <input type="checkbox" checked={require} onClick={()=>setRequire(!require)} />
            <span />
          </CustomCheckbox>
      </OptionText>
      <OptionText>
        <div>Require entries to be distinct</div>
        <CustomCheckbox>
            <input type="checkbox"/>
            <span />
          </CustomCheckbox>
      </OptionText>
      <OptionText style={{border: 'none'}}>
        <div>Entry limit for characters</div>
        <CustomCheckbox>
            <input type="checkbox" checked={!disable} onClick={()=>setDisable(!disable)} />
            <span />
          </CustomCheckbox>
      </OptionText>
      </Options>
      <WarningTxt>Restrict the maximum character count that can be enterd in this field.</WarningTxt>
      <InputWrapper >
      <DescriptionInput type="number" disabled={disable} value={charLimit} onChange={(e)=>{setCharLimit(parseInt(e.target.value)); handleTextBoxCount(e)}} placeholder= "Enter a value"/> 
      <CounterDiv>
      <div><img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/uparrow.svg" onClick={handleIncrement} alt="" height={5} /></div> 
      <div><img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/downarrow.svg" onClick={handleDecrement} alt="" height={5} /></div>
      </CounterDiv>
      </InputWrapper>
        </>
      ): (
        <>
        <PreviewWrap>
        <TitleDiv> {texttBox}</TitleDiv>
        <div style={{fontSize: 'x-small', color: '#C72C88', marginRight: -280+'px'}}>{require? '*required' :''}</div>
        <TitleInput  style={{textAlign: 'center', fontSize:'small', display:'flex', alignItems: 'center', justifyContent:'center'}} >
        Single line of text</TitleInput>
        <div style={{fontSize: 'x-small', color: '#C72C88', marginRight: -280+'px'}}>{!disable? (`${charLimit} characters`) :''}</div>
             </PreviewWrap>
        </>
      )}
      

    </>
  );
};

export default TextBoxPopup;
