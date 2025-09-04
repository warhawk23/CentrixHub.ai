import React, { useState } from "react";
import Header from "./Header";
import styled from "styled-components";
import EditorSection from "./EditorSection";
import AddParticipantModal from "./AddParticipantModal";

const EditorContainer = styled.div`
  background-color: #f2f4f7;
  padding: 0px;
  margin: 0px;
  width: 100%;
  font-family: Roboto;
`;
const Index = () => {
  const [isAddParticipantModalOpen, setIsAddParticipantModalOpen] = useState(false);
  const [users, setUsers] = useState(["Abdul Rehman", "Shehzad"]);
  function openModal(){
    setIsAddParticipantModalOpen(true);
  }
  function closeModal(){
    setIsAddParticipantModalOpen(false);
  }
  return (<>
      <EditorContainer>
        <Header openModal={openModal}/>
        <EditorSection openModal={openModal} users={users}/>
      </EditorContainer>
      {
        isAddParticipantModalOpen && 
        <AddParticipantModal users={users} closeModal={closeModal} setUsers={setUsers} />
      }
    </>
  );
};

export default Index;
