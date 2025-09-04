import React, { useState, useEffect } from "react";
import styled from "styled-components";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import "./ModalStyles.css";
const HistoryContainer = styled.div`
  width: 319px;
  height: 100vh;
  background: white;
  position: fixed;
  right: 0;
  box-shadow: -2px 0 4px rgba(0, 0, 0, 0.1);
  font-family: "Roboto", sans-serif;
  overflow-y: auto;
`;

const CrossIcon = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 10px 10px 0px 10px;
`;

const HistoryHeader = styled.div`
  display: flex;
  align-items: center;
  padding: 2px 16px 12px 16px;
  font-size: 1.25rem;
  font-weight: 500;
  color: #333;
`;

const HistoryImg = styled.img`
  margin-right: 8px;
`;

const SearchBar = styled.div`
  display: flex;
  align-items: center;
  padding: 8px 16px;
  margin: 8px;
  border: 1px solid #ccc;
  border-radius: 50px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 4px 8px;
  font-size: 0.875rem;
  border: none;
  &:focus {
    border: none;
    outline: none;
  }
`;

const SectionIcon = styled.img`
  margin-right: 8px;
  transform: ${({ isOpen }) => (isOpen ? "rotate(0deg)" : "rotate(-90deg)")};
  transition: transform 0.3s;
`;

const HistoryItem = styled.div`
  display: flex;
  flex-direction: column;
  margin: 0px 10px;
  padding: 12px 16px;
  position: relative;
  cursor: pointer;
  border-radius: 8px; /* Rounded corners */

  &:hover {
    background-color: rgba(16, 137, 143, 0.15); /* Subtle light background */
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); /* Hover shadow */
    .hover-icons {
      color: #0073e6; /* Accent color for icons on hover */
    }
    .hover-details {
      display: flex;
    }
  }

  transition: all 0.3s ease; /* Smooth transition effect */
`;
const SectionTitle = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  font-size: 1rem;
  font-weight: 500;
  color: #666;
  cursor: pointer;
  border-radius: 8px; /* Rounded corners */
  background: ${({ isOpen }) =>
    isOpen ? "#e6f7ff" : "transparent"}; /* Highlight open sections */

  &:hover {
    background-color: #f1f5f9; /* Light hover background */
  }

  transition: background-color 0.3s ease; /* Smooth background transition */
`;
const ItemTop = styled.div`
  display: flex;
  // align-items: center; /* Center-align icon and text */
  gap: 10px; /* Add spacing between icon and text */
  font-size: 0.875rem;
  color: #555;
  margin-bottom: 4px;
`;

const ItemIcon = styled.img`
  width: 15px;
  height: 15px;
  margin-right: 4px 8px;
  ${HistoryItem}:hover & {
    content: url(${(props) => props.hoverIcon});
  }
`;

const ItemText = styled.div`
  display: flex;
  flex-direction: column;
  font-size: 1rem;
  font-weight: 500;
  color: #000;
`;

const ItemTitle = styled.div`
  font-size: 0.7rem;
  color: #282828;
`;

const HoverDetails = styled.div`
  display: none;
  align-items: center;
  font-size: 0.75rem;
  color: #555; /* Subtle text color */
  margin: 4px 10px 0 25px;

  .icon {
    margin-right: 5px;
    transition: color 0.3s ease; /* Smooth color transition */
  }

  &:hover .icon {
    color: #0073e6; /* Accent color on icon hover */
  }
`;
const History = ({ historyData, setHistory }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [groupedData, setGroupedData] = useState({
    today: [],
    past7Days: [],
    past30Days: [],
  });
  const [searchQuery, setSearchQuery] = useState(""); // State for search query
  const getIconForTitle = (title) => {
    switch (title) {
      case "ClientName Updated":
        return { default: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg", hover: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredtextbox.svg" };
      case "Email Updated":
        return { default: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg", hover: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredtextbox.svg" };
      case "CompanyName Updated":
        return { default: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg", hover: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredtextbox.svg" };
      case "Industry Updated":
        return { default: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radio.svg", hover: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredRadio.svg" };
      case "Size Updated":
        return { default: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/radio.svg", hover: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredRadio.svg" };
      case "Label Updated":
        return { default: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+293.svg", hover: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredDescription.svg" };
      case "Status Updated":
        return { default: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+293.svg", hover: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredDescription.svg" };
      case "PhoneNo Updated":
        return { default: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Group+302.svg", hover: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ContactIcon.svg" };
      default:
        return { default: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/PencilIcon.svg", hover: "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/coloredtextbox.svg" }; // Fallback icons
    }
  };

  const updatedHistoryData = historyData.map((item) => {
    const icons = getIconForTitle(item.title);
    return { ...item, icon: icons.default, hoverIcon: icons.hover };
  });
  useEffect(() => {
    const now = new Date();
    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );
    const sevenDaysAgo = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - 7
    );
    const thirtyDaysAgo = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() - 30
    );

    const formatTimeDate = (createdAt) => {
      const dateObj = new Date(createdAt);
      return {
        time: dateObj.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        date: dateObj.toLocaleDateString(),
      };
    };

    const today = updatedHistoryData
      .filter((item) => new Date(item.createdAt) >= startOfToday)
      .map((item) => ({
        ...item,
        ...formatTimeDate(item.createdAt),
      }));

    const past7Days = updatedHistoryData
      .filter((item) => {
        const createdAt = new Date(item.createdAt);
        return createdAt < startOfToday && createdAt >= sevenDaysAgo;
      })
      .map((item) => ({
        ...item,
        ...formatTimeDate(item.createdAt),
      }));

    const past30Days = updatedHistoryData
      .filter((item) => {
        const createdAt = new Date(item.createdAt);
        return createdAt < sevenDaysAgo && createdAt >= thirtyDaysAgo;
      })
      .map((item) => ({
        ...item,
        ...formatTimeDate(item.createdAt),
      }));

    setGroupedData({ today, past7Days, past30Days });
  }, [updatedHistoryData]);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value.toLowerCase());
  };

  const getFilteredData = () => {
    const filterItems = (items) =>
      items.filter((item) =>
        ["title", "details", "description", "time", "date"].some((key) =>
          item[key]?.toLowerCase().includes(searchQuery)
        )
      );

    return {
      today: filterItems(groupedData.today),
      past7Days: filterItems(groupedData.past7Days),
      past30Days: filterItems(groupedData.past30Days),
    };
  };
  const [collapsedSections, setCollapsedSections] = useState(
    historyData.map(() => false)
  );
  const filteredData = getFilteredData();
  const toggleSection = (index) => {
    setCollapsedSections((prev) => {
      const newState = [...prev];
      newState[index] = !newState[index];
      return newState;
    });
  };

  return (
    <HistoryContainer className="scrollable-content">
      <CrossIcon onClick={() => setHistory(false)}>
        <img
          style={{
            backgroundColor: `#F8F8F8`,
            height: "18px",
            width: "18px",
            padding: "10px",
            borderRadius: "50%",
            cursor: "pointer",
          }}
          src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/closeIcon.svg"
          alt="Close"
        />
      </CrossIcon>

      <HistoryHeader>
        <HistoryImg src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/clock.svg" alt="Clock" />
        History
      </HistoryHeader>

      <SearchBar>
        <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/SearchIcon.svg" alt="Search" style={{ marginRight: "8px" }} />
        <SearchInput
          type="text"
          placeholder="Search here..."
          value={searchQuery}
          onChange={handleSearch}
        />
      </SearchBar>

      {Object.entries(filteredData).map(([key, items], sectionIndex) => (
        <div key={sectionIndex}>
          <SectionTitle onClick={() => toggleSection(sectionIndex)}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <SectionIcon
                src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ArrowDownIcon.svg"
                alt="Arrow"
                isOpen={!collapsedSections[sectionIndex]}
              />
              <span style={{ color: "#d8d8d8" }}>
                {key === "today"
                  ? "Today"
                  : key === "past7Days"
                  ? "Past 7 Days"
                  : "Past 30 Days"}
              </span>
            </div>
          </SectionTitle>
          {!collapsedSections[sectionIndex] &&
            items.map((item, itemIndex) => (
              <HistoryItem
                key={itemIndex}
                onMouseEnter={() => setHoveredIndex(itemIndex)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <ItemTop>
                  <ItemIcon
                    src={
                      hoveredIndex === itemIndex ? item.hoverIcon : item.icon
                    }
                    alt="icon"
                  />
                  <ItemText>
                    <span style={{ marginBottom: "10px" }}>
                      {item.details || item.title}
                    </span>
                    <ItemTitle>{item.description}</ItemTitle>
                  </ItemText>
                </ItemTop>
                <HoverDetails className="hover-details">
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      marginRight: "15px",
                    }}
                  >
                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/tealClockIcon.svg" alt="Time" className="icon" />
                    <span style={{ color: "#C72C88" }}>{item.time}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/calendarIcon.svg" alt="Date" className="icon" />
                    <span style={{ color: "#C72C88" }}>{item.date}</span>
                  </div>
                </HoverDetails>
              </HistoryItem>
            ))}
        </div>
      ))}
    </HistoryContainer>
  );
};

export default History;
