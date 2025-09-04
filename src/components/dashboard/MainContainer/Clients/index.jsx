import React, { useState } from 'react'
import NewClient from './NewClient';
import Content from './Content';
import styled from 'styled-components';
import ViewContact from './ViewContact';
import EditContact from './EditContact';

const Index = () => {
  const [showForm, setShowForm] = useState(false);
  const [viewContact, setViewContact] = useState(false);
  const [editContact, setEditContact] = useState(false)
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
const ContentDiv = styled.div`
min-width: 96%;
min-height : 100%;
background: white;

`;

  return (
    <>
    <ContentDiv>
      {viewContact ? (
          <ViewContact setViewContact={setViewContact} setEditContact={setEditContact}  />
      )
      :(<Content setShowForm={setShowForm} setViewContact={setViewContact} setEditContact={setEditContact} />)}
    </ContentDiv>
    {showForm && (
        <Overlay>
          <NewClient setShowForm={setShowForm} />
        </Overlay>
    )}
    {
      editContact && (
        <Overlay>
          <EditContact setEditContact={setEditContact}/>
        </Overlay>
      )
    }
      
    </>
  )

}
export default Index;
