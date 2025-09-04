import React from "react";
import styled from "styled-components";
import ProposalEditor from "../components/dashboard/MainContainer/ProposalEditor/Index";
const Container = styled.div`
  display: flex;
  width: 100%;
  margin: 0;
  padding: 0;
`;
function ProposalEditorPage() {
  return (
    <Container>
      <ProposalEditor />
    </Container>
  );
}

export default ProposalEditorPage;
