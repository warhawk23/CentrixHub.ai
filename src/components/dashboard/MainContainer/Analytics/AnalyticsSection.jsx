import React, { useState } from "react";
import styled from "styled-components";
import {
  FaFileAlt,
  FaPaperPlane,
  FaCheck,
  FaSync,
  FaTimes,
} from "react-icons/fa";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import ActivitiesContainer from "./ActivitiesContainer";

// Register necessary chart components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const AnalyticsSection = () => {
  const [activeTab, setActiveTab] = useState("Today");
  const [isActivity, setIsActivity]=useState(true);

  const getDaysInMonth = () => {
    const daysInMonth = [];
    const today = new Date();
    const month = today.getMonth();
    const year = today.getFullYear();
    const days = new Date(year, month + 1, 0).getDate();
    const monthNames = [
      "jan",
      "feb",
      "mar",
      "apr",
      "may",
      "jun",
      "jul",
      "aug",
      "sep",
      "oct",
      "nov",
      "dec",
    ];
    const monthName = monthNames[month];

    for (let i = 1; i <= days; i++) {
      daysInMonth.push(`${i} ${monthName}`);
    }

    return daysInMonth;
  };
  const dummyUserData = [
    { id: 1, name: "John Doe", time: "00:15 hr", location: "Email" },
    { id: 2, name: "Jane Smith", time: "00:30 hr", location: "Meeting" },
    {
      id: 3,
      name: "Michael Johnson",
      time: "01:00 hr",
      location: "Phone Call",
    },
  ];
  const days = getDaysInMonth();
  const activityData = [
    0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    0, 0, 0, 0, 0,
  ];

  const data = {
    labels: days,
    datasets: [
      {
        label: "Activity",
        data: activityData.slice(0, days.length),
        backgroundColor: "#C72C88",
        borderColor: "#C72C88",
        borderWidth: 2,
        barThickness: 30,
        borderRadius: 20,
        zIndex: 10,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          maxRotation: 0,
          minRotation: 0,
          font: {
            size: 10,
          },
        },
      },
      y: {
        grid: {
          display: false,
        },
        ticks: {
          display: false,
          max: 10,
        },
      },
    },
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  return (
    <MainContainer>
      <Container>
        <MainRow>
          <LeftSide>
            <SearchAndFilter>
              <FilterContainer>
                <FilterBox>
                  <span>Search By Document</span>
                </FilterBox>
              </FilterContainer>
              <FilterContainer>
                <FilterBox>
                  <span>Filter by User</span>
                </FilterBox>
              </FilterContainer>
            </SearchAndFilter>
            <ActionItems>
              <ActionItem>
                <ActionText>
                  <StyledTitle>Pages Created</StyledTitle>
                  <Number>45</Number>
                </ActionText>
                <ActionIcon>
                  <FaFileAlt />
                </ActionIcon>
              </ActionItem>
              <VerticalLine />
              <ActionItem>
                <ActionText>
                  <StyledTitle>Sent</StyledTitle>
                  <Number>30</Number>
                </ActionText>
                <ActionIcon>
                  <FaPaperPlane />
                </ActionIcon>
              </ActionItem>
              <VerticalLine />
              <ActionItem>
                <ActionText>
                  <StyledTitle>Completed</StyledTitle>
                  <Number>25</Number>
                </ActionText>
                <ActionIcon>
                  <FaCheck />
                </ActionIcon>
              </ActionItem>
              <VerticalLine />
              <ActionItem>
                <ActionText>
                  <StyledTitle>In Progress</StyledTitle>
                  <Number>10</Number>
                </ActionText>
                <ActionIcon>
                  <FaSync />
                </ActionIcon>
              </ActionItem>
              <VerticalLine />
              <ActionItem>
                <ActionText>
                  <StyledTitle>Declined</StyledTitle>
                  <Number>5</Number>
                </ActionText>
                <ActionIcon>
                  <FaTimes />
                </ActionIcon>
              </ActionItem>
            </ActionItems>
          </LeftSide>

          <RightSide>
            <CardsContainer>
              <Card bgColor="#252222">
                <CardIcon>
                  <FaFileAlt size={30} />
                </CardIcon>
                <CardNumber>03</CardNumber>
                <CardText>Document views</CardText>
              </Card>
              <Card bgColor="#FBBC1D">
                <CardIcon>
                  <FaPaperPlane size={30} />
                </CardIcon>
                <CardNumber>12</CardNumber>
                <CardText>Interactions</CardText>
              </Card>
              <Card bgColor="#63C7ED">
                <CardIcon>
                  <FaSync size={30} />
                </CardIcon>
                <CardNumber>20:12 min</CardNumber>
                <CardText>Time Duration</CardText>
              </Card>
            </CardsContainer>
          </RightSide>
        </MainRow>

        <Timeline>
          <Tabs>
            <Tab
              isActive={activeTab === "Today"}
              onClick={() => handleTabClick("Today")}
            >
              Today
            </Tab>
            <Tab
              isActive={activeTab === "1 week"}
              onClick={() => handleTabClick("1 week")}
            >
              1 week
            </Tab>
            <Tab
              isActive={activeTab === "1 month"}
              onClick={() => handleTabClick("1 month")}
            >
              1 month
            </Tab>
            <Tab
              isActive={activeTab === "1 year"}
              onClick={() => handleTabClick("1 year")}
            >
              1 year
            </Tab>
            <Tab
              isActive={activeTab === "All Time"}
              onClick={() => handleTabClick("All Time")}
            >
              All Time
            </Tab>
          </Tabs>
          <TimelineGraph>
            <Bar data={data} options={options} height={150} />
          </TimelineGraph>
        </Timeline>
        <ActivityWrapper>
          <UserList>
            <UserHeader>
              <span>NAME</span>
              <span>TIME</span>
              <span>LOCATION</span>
              <span>TIME SPENT</span>
            </UserHeader>

            {dummyUserData.length === 0 ? (
              <NoEntriesMessage>No entries during this time</NoEntriesMessage>
            ) : (
              dummyUserData.map((user) => (
                <UserItem key={user.id}>
                  <UserInfo>
                    <UserName>{user.name}</UserName>
                    <UserTime>{user.time}</UserTime>
                  </UserInfo>
                  <UserLocation>{user.location}</UserLocation>
                  <UserTimeSpent>{user.time}</UserTimeSpent>
                </UserItem>
              ))
            )}
          </UserList>
          <ActivityLog>
  {isActivity ? (<ActivitiesContainer />) : (
    <>
      <ActivityLogHeader>
        <h3>No entries during this time</h3>
      </ActivityLogHeader>
      <ActivityDetails>
        <h4>Email</h4>
        <p>No activity recorded. Send an invitation to your clients</p>
      </ActivityDetails>
    </>
  )}
          </ActivityLog>
        </ActivityWrapper>
      </Container>
    </MainContainer>
  );
};

export default AnalyticsSection;

const MainContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #cbd5e1;
  width: 100%;
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  background-color: #cbd5e1;
  padding: 30px;
  width: 75%;
`;

const MainRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

const LeftSide = styled.div`
  display: flex;
  flex-direction: column;
  width: 65%;
`;

const RightSide = styled.div`
  display: flex;
  justify-content: space-between;
  width: 33%;
`;

const SearchAndFilter = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  width: 35%;
`;

const FilterBox = styled.div`
  background-color: #fff;
  padding: 8px 15px;
  border-radius: 4px;
  border: 1px solid #ccc;
  cursor: pointer;
  width: 100%;
`;

const ActionItems = styled.div`
  display: flex;
  align-items: center;
  margin-top: 20px;
  background-color: #fff;
  border-radius: 4px;
`;

const ActionItem = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  background-color: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 14px;
  color: #333;
`;

const ActionIcon = styled.div`
  font-size: 20px;
  margin-right: 10px;
`;

const ActionText = styled.div`
  display: flex;
  flex-direction: column;
`;

const StyledTitle = styled.span`
  font-size: 14px;
  font-weight: bold;
`;

const Number = styled.span`
  font-size: 12px;
  color: #7a7a7a;
`;

const VerticalLine = styled.div`
  height: 30px;
  border-left: 1px solid #ccc;
  margin: 0 10px;
`;

const CardsContainer = styled.div`
  display: flex;
  justify-content: left;
  width: 100%;
  gap: 5px;
`;

const Card = styled.div`
  background-color: ${(props) => props.bgColor};
  padding: 10px 5px;
  border-radius: 8px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  display: flex;
  color: #fff;
  gap: 10px;
  flex-direction: column;
  justify-content: center;
  width: 30%;
`;

const CardIcon = styled.div`
  font-size: 20px;
`;

const CardNumber = styled.div`
  font-size: 18px;
  font-weight: bold;
  color: #fff;
`;

const CardText = styled.div`
  font-size: 14px;
  color: #fff;
`;

const Tabs = styled.div`
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
`;

const Tab = styled.div`
  padding: 12px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-weight: ${(props) => (props.isActive ? "bold" : "normal")};
  border-bottom: ${(props) => (props.isActive ? "3px solid #C72C88" : "none")};
`;

const Timeline = styled.div`
  background: white;
  padding: 20px;
  border-radius: 8px;
  margin: 30px 0;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
`;

const TimelineGraph = styled.div`
  width: 100%;
  background-color: #fff;
  border-radius: 4px;
`;

const ActivityWrapper = styled.div`
  display: flex;
  justify-content: space-between;
  background: none;
  padding: 5px;
  border-radius: 8px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
`;

const UserList = styled.div`
  width: 52%;
  background: white;
  padding: 20px;
  border-radius: 8px;
`;

const UserHeader = styled.div`
  display: flex;
  justify-content: space-between;
  font-weight: bold;
  font-size: 14px;
  padding: 8px;
  border-radius: 5px;
  margin-bottom: 5px;
  background-color: #10898f;
  color: #333;
`;

const UserItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 5px;
  background-color: #f5f5f5;
  border-radius: 4px;
  margin-bottom: 5px;
`;

const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  width: 30%;
`;

const UserName = styled.span`
  font-weight: bold;
  font-size: 14px;
`;

const UserTime = styled.span`
  font-size: 12px;
  color: #7a7a7a;
`;

const UserLocation = styled.span`
  font-size: 12px;
  color: #7a7a7a;
`;

const UserTimeSpent = styled.span`
  font-size: 12px;
  color: #7a7a7a;
`;

const NoEntriesMessage = styled.div`
  text-align: center;
  font-size: 16px;
  color: #7a7a7a;
  margin-top: 20px;
`;

const ActivityLogHeader = styled.div`
  margin-bottom: 15px;
`;
const ActivityLog = styled.div`
  width: 43%;
  display: flex;
  flex-direction: column;
  background: white;
  padding: 20px;
  border-radius: 8px;
`;
const ActivityDetails = styled.div`
  text-align: center;
  margin-top: 20px;
  font-size: 16px;
  color: #7a7a7a;
`;
