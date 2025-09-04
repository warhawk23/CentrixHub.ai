import React, { useState, useEffect, useRef } from "react";
import { useDispatch } from "react-redux";
import {
  addFilter,
  removeFilter,
  addLabelFilter,
  removeLabelFilter,
} from "../../../../store/filterSlice"; // import the actions
import axios from "axios";
import styled from "styled-components";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import SearchField from "../Dashboard/SearchField";
import SearchFilter from "./SearchFilter";
import LabelFilter from "./LabelFilter";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import Table from "./Table";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

const ContentContainer = styled.div`
  font-family: "Roboto";
  .icon1bg {
    background-color: #10898f;
    padding: 8px;
    border-radius: 50%;
    height: 6%;
  }
  .icon2bg {
    background-color: #c72c88;
    padding: 8px;
    border-radius: 50%;
    height: 6%;
  }
  .clienttxt {
    font-weight: 500;
    padding: 6px;
  }
`;
const NavbarDiv = styled.div`
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #f2f4f7;
  height: 12vh;
  margin-right: 10px;
`;

const Card = styled.div`
  width: 18%;
  height: 14%;
  padding: 0.5rem 1rem;
  border: 1px solid rgb(242, 244, 247);
  border-radius: 20px;
  margin-top: 32px;
`;

const IconWrapper = styled.div`
  display: flex;
  justify-content: space-around;
`;

const IconText = styled.p`
  color: gray;
  font-size: 72%;
  height: 12px;
`;

const IconTextLarge = styled.p`
  font-size: 1.125rem;
  font-weight: 600;
  color: rgb(45, 55, 72);
  font-family: sans-serif;
`;

const IconTextColored = styled.p`
  color: ${(props) => props.color || "#10898F"};
  padding: 0.25rem 0.5rem;
  background-color: rgb(242, 244, 247);
  border-radius: 9999px;
  height: 3%;
  font-size: 0.75rem;
  font-weight: 600;
`;
const Button = styled.button`
  outline: none;
  border: 1px solid ${(props) => (props.primary ? "#10898F" : "lightgrey")};
  color: ${(props) => (props.primary ? "white" : "#10898F")};
  height: 32px;
  background: ${(props) => (props.primary ? "#10898F" : "white")};
  border-radius: 6px;
  font-size: smaller;
  margin-left: 8px;
`;
const NewClient = styled.button`
  outline: none;
  border: 1px solid ${(props) => (props.primary ? "#10898F" : "lightgrey")};
  color: ${(props) => (props.primary ? "white" : "#10898F")};
  height: 32px;
  background: ${(props) => (props.primary ? "#10898F" : "white")};
  border-radius: 6px;
  font-size: smaller;
  margin-left: 8px;
  margin-right: 10px;
`;
const FiltersWrapper = styled.div`
  display: flex;
  flex-wrap: nowrap; // Prevent wrapping
  justify-content: flex-start; // Keep all filters in a single row
  gap: 8px; // Space between the filter elements
  overflow: hidden; // Prevent horizontal scroll
`;

const FilterInputContainer = styled.div`
  display: flex;
  align-items: center;
  flex-grow: 1;
  flex-shrink: 1;
  min-width: 30px;
  max-width: 134px;
  position: relative;
  margin-right: 1%;
`;

// const FilterInput = styled.input`
//   border: 1px solid #10898f;
//   width: 100%; // Make the input fill the entire container
//   border-radius: 6px;
//   padding: 6px;
//   padding-right: 24px; // Space for the cross icon
//   outline: none;
//   font-size: small;
//   color: #10898f;
//   // height: 32px; // Fixed height for consistency
//   box-sizing: border-box; // Ensure padding is included in width calculation
//   white-space: nowrap; // Prevent text from wrapping inside the filter
// `;
const FilterInput = styled.input`
  border: 1px solid #10898f;
  width: 100%; // Make the input fill the entire container
  border-radius: 6px;
  padding: 6px;
  padding-right: 24px; // Space for the cross icon
  outline: none;
  font-size: small;
  color: #10898f;
  text-align: center; // This will center the text inside the input
  box-sizing: border-box; // Ensure padding is included in width calculation
  white-space: nowrap; // Prevent text from wrapping inside the filter
`;
const CrossIcon = styled(FontAwesomeIcon)`
  position: absolute;
  top: 50%;
  right: 8px;
  transform: translateY(-50%);
  cursor: pointer;
  color: grey;
`;

// Main component
const Content = ({ setShowForm, setViewContact, setEditContact }) => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [selectedFilter, setSelectedFilters] = useState([]);
  const [labelFilter, setLabelFilter] = useState([]);

  const dispatch = useDispatch();
  const [analytics, setAnalytics] = useState({
    totalClients: 0,
    newClients: 0,
    contactedClients: 0,
    inProgressClients: 0,
    totalClientsPercentage: "0%",
    newClientsPercentage: "0%",
    contactedClientsPercentage: "0%",
    inProgressClientsPercentage: "0%",
  });
  function getCookie(name) {
    const match = document.cookie.match(
      new RegExp("(^| )" + name + "=([^;]+)")
    );
    if (match) {
      return match[2]; // Extract the value after the = sign
    }
    return null;
  }
  useEffect(() => {
    const fetchClientAnalytics = async () => {
      try {
        const token = getCookie("jwt");
        const response = await axios.get(
          "https://dev-backend.centrixhub.ai/api/clients/analytics",

          {
            headers: {
              Authorization: `Bearer ${token}`, // Attach JWT token
            },
            withCredentials: true, // Send cookies with request
          }
        );
        if (response.data.status === "success") {
          const result = response.data.result;

          setAnalytics({
            totalClients: result[0].value,
            newClients: result[1].value,
            contactedClients: result[2].value,
            inProgressClients: result[3].value,
            totalClientsPercentage: parseFloat(result[0].percentage).toFixed(1),
            newClientsPercentage: parseFloat(result[1].percentage).toFixed(1),
            contactedClientsPercentage: parseFloat(
              result[2].percentage
            ).toFixed(1),
            inProgressClientsPercentage: parseFloat(
              result[3].percentage
            ).toFixed(1),
          });
        } else {
          console.error("Failed to fetch client analytics");
        }
      } catch (error) {
        console.error("Error fetching client analytics:", error);
      }
    };

    fetchClientAnalytics();
  }, []);
  const handleDropdownToggle = (type) => {
    setOpenDropdown(openDropdown === type ? null : type);
  };
  console.log(selectedFilter);

  const handleFilterChange = (option) => {
    // Check if the option is already in the selectedFilters array
    if (!selectedFilter.includes(option)) {
      setSelectedFilters((prev) => [...prev, option]);
      dispatch(addFilter(option)); // Dispatch the action to add the filter to redux
    }
  };

  const handleLabelFilterChange = (option) => {
    if (!labelFilter.includes(option)) {
      setLabelFilter((prev) => [...prev, option]);
      dispatch(addLabelFilter(option)); // Dispatch the action to add the label filter
    }
  };

  const handleFilterRemoval = (filter, type) => {
    // Updates local state based on filter type
    if (type === "status") {
      setSelectedFilters((prev) => prev.filter((f) => f !== filter));
      dispatch(removeFilter(filter)); // Dispatch the action after updating local state
    } else {
      setLabelFilter((prev) => prev.filter((f) => f !== filter));
      dispatch(removeLabelFilter(filter)); // Dispatch the action after updating local state
    }
  };

  return (
    <ContentContainer>
      <NavbarDiv>
        <h3>Sales Lead</h3>
        <SearchField />
      </NavbarDiv>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginRight: 8 + "px",
        }}
      >
        <Card>
          <IconWrapper>
            <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+221.svg" alt="Total Clients Icon" className="icon1bg " />
            <IconText>Total Clients</IconText>
          </IconWrapper>
          <IconWrapper>
            <IconTextLarge>{analytics.totalClients}</IconTextLarge>
            <IconTextColored>
              {analytics.totalClientsPercentage}
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+214.svg" alt="" />
            </IconTextColored>
          </IconWrapper>
        </Card>
        <Card>
          <IconWrapper>
            <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+221.svg" alt="Total Clients Icon" className="icon2bg" />
            <IconText>New Clients</IconText>
          </IconWrapper>
          <IconWrapper>
            <IconTextLarge>{analytics.newClients}</IconTextLarge>
            <IconTextColored>
              <span style={{ color: "#C72C88" }}>
                {analytics.newClientsPercentage}
              </span>
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+213.svg"  alt="" />
            </IconTextColored>
          </IconWrapper>
        </Card>
        <Card>
          <IconWrapper>
            <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+221.svg" alt="Total Clients Icon" className="icon1bg  " />
            <IconText>Contacted Clients</IconText>
          </IconWrapper>
          <IconWrapper>
            <IconTextLarge>{analytics.contactedClients}</IconTextLarge>
            <IconTextColored>
              {analytics.contactedClientsPercentage}
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+214.svg"  alt="" />{" "}
            </IconTextColored>
          </IconWrapper>
        </Card>
        <Card>
          <IconWrapper>
            <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+221.svg" alt="Total Clients Icon" className="icon2bg  " />
            <IconText>IN Progress Clients</IconText>
          </IconWrapper>
          <IconWrapper>
            <IconTextLarge>{analytics.inProgressClients}</IconTextLarge>
            <IconTextColored>
              <span style={{ color: "#C72C88" }}>
                {analytics.inProgressClientsPercentage}
              </span>
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+213.svg"  alt="" />
            </IconTextColored>
          </IconWrapper>
        </Card>

        {/* Add similar Cards for other client information */}
      </div>

      <div
        style={{
          marginTop: 32 + "px",
          marginBottom: 12 + "px",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex" }}>
          <span className="clienttxt">Clients</span>
        </div>
        <div>
          <Button>
            <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+96.svg"  alt="upload" style={{ marginRight: 12 + "px" }} />
            Upload CVS
          </Button>
          {/* <Button><FontAwesomeIcon icon={faPlus} style={{marginRight : 10+'px'}} />Add Contact</Button> */}
          <NewClient
            primary
            onClick={() => setShowForm(true)}
            style={{ cursor: "pointer" }}
          >
            <FontAwesomeIcon icon={faPlus} style={{ marginRight: 10 + "px" }} />
            New Client
          </NewClient>
        </div>
      </div>

      <div style={{ display: "flex", marginBottom: 18 + "px" }}>
        <SearchFilter
          isOpen={openDropdown === "search"}
          onToggle={() => handleDropdownToggle("search")}
          onFilterChange={handleFilterChange}
        />
        <LabelFilter
          isOpen={openDropdown === "label"}
          onToggle={() => handleDropdownToggle("label")}
          handleLabelFilter={handleLabelFilterChange}
        />

        <FiltersWrapper>
          {selectedFilter.map((filter, index) => (
            <FilterInputContainer key={index}>
              <FilterInput value={filter} readOnly />
              <CrossIcon
                icon={faTimes}
                onClick={() => handleFilterRemoval(filter, "status")}
              />
            </FilterInputContainer>
          ))}
          {labelFilter.map((filter, index) => (
            <FilterInputContainer key={index}>
              <FilterInput value={filter} readOnly />
              <CrossIcon
                icon={faTimes}
                onClick={() => handleFilterRemoval(filter, "label")}
              />
            </FilterInputContainer>
          ))}
        </FiltersWrapper>
      </div>

      <div style={{ marginRight: 10 + "px" }}>
        <Table
          selectedFilter={selectedFilter}
          setViewContact={setViewContact}
          setEditContact={setEditContact}
        />
      </div>
    </ContentContainer>
  );
};
export default Content;
