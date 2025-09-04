import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch, faCaretDown, faPlus } from '@fortawesome/free-solid-svg-icons';
import styled from 'styled-components';


const UserContainer = styled.div`
    display: flex;
    align-items: center;
    margin-top: 10px;
`;

const UserInfo = styled.div`
    display: flex;
    flex-direction: column;
`;
const SearchBox = styled.div`
    display: flex;
    align-items: center;
    border: 1px solid #ddd;
    border-radius: 4px;
    padding: 5px;
    margin-top: 8px;
`;

const SearchInput = styled.input`
    border: none;
    outline: none;
    flex: 1;
    padding: 4px;
    font-family: 'Roboto';
    font-size: 10px;
    line-height: 14px;

    &::placeholder {
        color: #bbb;
    }
`;

const IconContainer = styled.div`
    display: flex;
    align-items: center;
`;

const HighlightedText = styled.span`
    color: #10898f; /* Style for the highlighted text */
`;

const Avatar = styled.div`
    background-color: white;
    border-radius: 50%;
    width: 24px; /* Adjust size as needed */
    height: 24px; /* Adjust size as needed */
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 8px; /* Space between avatar and button */
`;
const ButtonContainer = styled.button`
    display: flex;
    align-items: center;
    background-color: #10898f;
    color: white;
    border-radius: 6px;
    padding: 6px;
    border: none;
    width: 10vw;
    height: 5vh;
    cursor: pointer;
`;
const IconImage = styled.img`
    width: 15px; /* Adjust size as needed */
    height: 15px; /* Adjust size as needed */
    margin-right: 8px; /* Space between icon and button text */
`;

const Recipients = ()=> {

    const [users, setUsers] = useState([]);


    return (

        <>

<div
style = {{

    display:'flex',
    flexDirection:'column'

}}

>

<h3

style ={{

    fontFamily:'Roboto',
    fontSize:'12px',
    lineHeight:'16.41px',
    fontWeight:'500'

}}

>Recipients</h3>

<span

style = {{

    fontFamily:'Roboto',
    fontSize:'10px',
    lineHeight:'14px',
    color:'#949494'
}}

>Ensure you add at least one recipient to access or sign the document</span>

<SearchBox>
                <IconContainer>
                    <FontAwesomeIcon icon={faSearch} />
                </IconContainer>
                <SearchInput type="text" placeholder="type name or email" />
                <IconContainer>
                    <FontAwesomeIcon icon={faCaretDown} />
                </IconContainer>
            </SearchBox>

            <h3
            style = {{

                fontFamily:'Roboto',
                fontSize:'12px',
                lineHeight:'16.41px',
                fontWeight:'500'
            }}
            
            >Signer</h3>

            <span

style = {{

    fontFamily:'Roboto',
    fontSize:'10px',
    lineHeight:'14px',
    color:'#949494'
}}
            
            >Add a signer to the document by clicking <HighlightedText>Add Recipients</HighlightedText></span>

<h3

style ={{

    fontFamily:'Roboto',
    fontSize:'12px',
    lineHeight:'16.41px',
    fontWeight:'500'

}}


>Document Sent</h3>

<span

style = {{

    fontFamily:'Roboto',
    fontSize:'10px',
    lineHeight:'14px',
    color:'#949494'
}}

>The person you send the document to will show up here</span>

<h3

style ={{

    fontFamily:'Roboto',
    fontSize:'12px',
    lineHeight:'16.41px',
    fontWeight:'500'

}}

>Invite Signer</h3>

<ButtonContainer>
<IconImage src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/add.svg" alt="Add Recipient Icon" />
                Add Recipient
            </ButtonContainer>

            


</div>



</>
    )
}

export default Recipients