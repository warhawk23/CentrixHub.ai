import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import styled from "styled-components";
import Dashboard from "./Dashboard";
import Client from "./Clients";
import Projects from "./Projects";
import Proposal from "./Proposal";
import Reports from "./Reports";
import Team from "./Team";
import { useLocation } from "react-router-dom";
import Calendar from "./Calender";
import InformationPopup from "./InformationPopup";

const ContentContainer = styled.div`
  flex-grow: 1;
  overflow-y: auto;
`;

const MainContent = () => {
  const location = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(location.search); // Parse query params
    if (params.get("fromWelcome") === "true") {
      setShowPopup(true); // Show the popup only if fromWelcome is true
    }
  }, [location]);
  const activeTab = useSelector((state) => state.tab.activeTab);

  const [showPopup, setShowPopup] = useState(false);
  const renderContent = () => {
    switch (activeTab) {
      case "Dashboard":
        return <Dashboard />;
      case "Clients":
        return <Client />;
      case "Proposals":
        return <Proposal />;
      case "Projects":
        return <Projects />;
      case "Team":
        return <Team />;
      case "Calendar":
        return <Calendar />;
      case "Report":
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      <ContentContainer>{renderContent()}</ContentContainer>
      {showPopup && <InformationPopup closePopup={() => setShowPopup(false)} />}
    </>
  );
};

export default MainContent;
