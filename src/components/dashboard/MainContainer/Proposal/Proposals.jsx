import axios from 'axios';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import styled from 'styled-components';

const Container = styled.div`
  width: 100%;
  border-radius: 8px;
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
  font-size: small;
  margin-top: 14px;
`;

const Header = styled.div`
  position: relative;
  background-color: #10898f;
  color: white;
  padding: 10px 20px;
  border-radius: 8px 8px 0 0;
  display: flex;
  align-items: center;
  justify-content: space-between;

  /* Arrow shape on the left side */
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: -10px;
    transform: translateY(-50%);
    width: 0;
    height: 0;
    border-style: solid;
    border-width: 10px 10px 10px 0;
    border-color: transparent #10898f transparent transparent;
  }
`; 

const HeaderText = styled.div`
  display: flex;
  flex-direction: column;
`;

const List = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
`;

const ListItem = styled.li`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 20px;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background-color: #f9f9f9;
  }
`;

const TextGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

const IconContainer = styled.div`
  font-size: 16px;
  color: #10898f;
`;

const PencilIcon = styled.img`
  color: white;
  font-size: 16px;
`;
const SpanTxt = styled.span`
color: #697484;
`;
const Content = () => {
  const [documentCount, setDocumentCount]= useState(0)
  const [draftDocuments, setDraftDocuments] = useState(0)
  function getCookie(name) {
    const match = document.cookie.match(
      new RegExp("(^| )" + name + "=([^;]+)")
    );
    if (match) {
      return match[2]; // Extract the value after the `=` sign
    }
    return null;
  }

  const getAllProposal = async()=>{
    const token = getCookie("jwt");
        if (!token) {
          toast.error("User is not authenticated. Please login.");
          return;
        }
    try{
      let response = await axios.get('https://dev-backend.centrixhub.ai/api/proposals', {
        
          headers: {
            Authorization: `Bearer ${token}`, // Attaching JWT token in the Authorization header
          },
          withCredentials: true, // Ensures cookies are sent with the request
        
      })
      if(response.data.status === "success"){
        console.log(response.data.message, response.data)
        setDocumentCount(response.data.result.length)
        const draftCount = response.data.result.filter(doc => doc.status === "Draft").length;
        setDraftDocuments(draftCount);
      }
    }
    catch(err){
      console.log('Error fetching Proposals', err)
    }
  }
  useEffect(()=>{
    getAllProposal()
    getProposalById()
  },[])
  const getProposalById = async()=>{
    const token = getCookie("jwt");
        if (!token) {
          toast.error("User is not authenticated. Please login.");
          return;
        }
        try{
          let response = await axios.get('https://dev-backend.centrixhub.ai/api/proposals/67af30d387865007940d8e95', {
        
            headers: {
              Authorization: `Bearer ${token}`, // Attaching JWT token in the Authorization header
            },
            withCredentials: true, // Ensures cookies are sent with the request
          
        })
          if(response.data.status === "success"){
            console.log(response.data.message, response.data)
          }
        }
        catch(err){
          console.log('Error Fetching Proposal', err)
        }
  }

  return (
    <Container>
      {/* Header */}
      <Header>
        <HeaderText>
          <p style={{ margin: 0, fontWeight: 'bold' }}>All proposals</p>
          <span>{documentCount} Documents</span>
        </HeaderText>
        <PencilIcon src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/pencil-edit.svg" alt="pencil" height={18} />
      </Header>

      {/* List */}
      <List>
        <ListItem>
          <TextGroup>
            <p style={{ margin: 0 }}>Action required</p>
            <SpanTxt>0 Documents</SpanTxt>
          </TextGroup>
          <IconContainer>
            <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/warningCircle.svg" alt="warning" height={18} />
          </IconContainer>
        </ListItem>
        <ListItem>
          <TextGroup>
            {/* Draft */}
            <p style={{ margin: 0 }}>Draft</p> 
            <SpanTxt>{draftDocuments} Documents</SpanTxt>
          </TextGroup>
          <IconContainer>
          <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/warningCircle.svg" alt="warning" height={18}/>
          </IconContainer>
        </ListItem>
        <ListItem>
          <TextGroup>
            <p style={{ margin: 0 }}>Waiting for others</p>
            <SpanTxt>0 Documents</SpanTxt>
          </TextGroup>
          <IconContainer>
          <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Users.svg" alt="warning" height={18} />
          </IconContainer>
        </ListItem>
        <ListItem>
          <TextGroup>
            <p style={{ margin: 0 }}>Finalized</p>
            <SpanTxt>0 Documents</SpanTxt>
          </TextGroup>
          <IconContainer>
          <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/tick.svg" alt="warning" height={18} />
          </IconContainer>
        </ListItem>
        <ListItem>
          <TextGroup>
            <p style={{ margin: 0 }}>To approve</p>
            <SpanTxt>4 Documents</SpanTxt>
          </TextGroup>
          <IconContainer>
          <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/questionMark.svg" alt="warning" height={18} />
          </IconContainer>
        </ListItem>
        <ListItem>
          <TextGroup>
            <p style={{ margin: 0 }}>Declined</p>
            <SpanTxt>0 Documents</SpanTxt>
          </TextGroup>
          <IconContainer>
          <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/crossButton.svg" alt="cross" height={18} />
          </IconContainer>
        </ListItem>
      </List>
    </Container>
  );
};

export default Content;
