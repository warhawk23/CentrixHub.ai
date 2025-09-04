import styled from "styled-components";
import { BiHelpCircle } from "react-icons/bi";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab, toggleSidebar } from "../../store/tabSlice";
import { BsGraphUpArrow } from "react-icons/bs";
import { logout } from "../../store/authSlice";
import { useNavigate } from "react-router-dom";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { useEffect, useState } from "react";

const SidebarContainer = styled.div`
  display: flex;
  font-family: 'Roboto';
  flex-direction: column;
  width: ${({ collapsed }) => (collapsed ? "60px" : "200px")}; // Width based on collapsed state
  width: 16%;
  position: fixed;
  justify-content: space-between;
  height: 100vh;
  background-color: #ffffff;
  transition: width 0.3s ease; // Smooth transition for width change
  
`;

const Nav = styled.nav`
  padding-top: 0rem;
`;

const TabList = styled.ul`
  display: flex;
  flex-direction: column;
  padding: 0;
  gap: 0.6rem;
`;

const TabItem = styled.li`
  display: flex;
  align-items: center;
  padding: 0.4rem 1rem;
  cursor: pointer;
  background-color: ${({ active }) =>
    active ? "rgba(199, 44, 136, 0.09)" : "transparent"};
  color: ${({ active }) => (active ? "#319795" : "#4a5568")};
  border-left: ${({ active }) => (active ? "4px solid #d53f8c" : "none")};
  font-size: 0.7rem;
  text-align: left;
  z-index: 1;
  

  &:hover {
    color: #319795;
  }
`;

const TabText = styled.span`
  font-weight: 600;
  margin-left: 7px;
`;

const Footer = styled.div`
  margin-top: auto;
  display: flex;
  flex-direction: column;
  padding: 15px;
`;

const IconContainer = styled.div`
  display: flex;
  justify-content: space-around;
  font-size: 1rem;
  color: #4a5568;

  & > svg {
    cursor: pointer;
    transition: color 0.2s;

    &:hover {
      color: #319795;
    }
  }
`;

const UserProfile = styled.div`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 0.5rem 0;
  gap: 0.5rem;
`;

const UserImage = styled.img`
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  box-shadow: 0px 1px 2px rgba(0, 0, 0, 0.1);
`;

const UserInfo = styled.div`
  text-align: left;
`;

const UserName = styled.p`
  font-size: 0.875rem;
  font-weight: 600;
  color: #2d3748;
`;

const LogoContainer = styled.div`
  display: flex;
  justify-content: center;
  padding: 0 10%;
  height: 10vh;
`;

const LogoImage = styled.img`
  width: 100%;
  height: 10vh;
  cursor: pointer;
`;

const UserEmail = styled.p`
  font-size: 0.75rem;
  color: #319795;
`;
const TabItemIcon = styled.img`
  width: 12px; /* Adjust size as needed */
  height: 12px; /* Adjust size as needed */
  margin-right: 0.7rem;
`;

const BurgerIcon = styled.div`
  position: fixed;
  top: 20px;
  left: 20px;
  z-index: 1100;
  cursor: pointer;
  font-size: 1.5rem;
  padding: 10px;
  box-shadow: 0px 1px 5px rgba(0, 0, 0, 0.2);
`;
const LeftSidebar = () => {
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.tab.activeTab);
  const navigate = useNavigate();
  // const clientUserName = useSelector((state) => state.username.clientName);
  // const clientEmail = useSelector((state) => state.username.clientEmail);
  const [collapsed, setCollapsed] = useState(window.innerWidth <= 600);
  const handleLogout = () => {
    dispatch(logout()); // Clear auth state
    navigate("/login");
  };
  // Define tabs with icons as functions
  const tabs = [
    {
      name: "Dashboard",
      icon: (active) => (
        <TabItemIcon
          src={active ? "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DashboardIconActive.svg" : "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/DashboardIcon.svg"}
          alt="Dashboard Icon"
        />
      ),
    },
    {
      name: "Clients",
      icon: (active) => (
        <TabItemIcon
          src={active ? "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ClientIconActive.svg" : "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ClientIcon.svg"}
          alt="Client Icon"
        />
      ),
    },
    {
      name: "Proposals",
      icon: (active) => (
        <TabItemIcon
          src={active ? "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ProposalIconActive.svg" : "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ProposIconActive.svg"}
          alt="Proposal Icon"
        />
      ),
    },
    {
      name: "Projects",
      icon: (active) => (
        <TabItemIcon
          src={active ? "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/ProjectsIconActive.svg" : "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Projects.svg"}
          alt="Project Icon"
        />
      ),
    },
    {
      name: "Team",
      icon: (active) => (
        <TabItemIcon src={active ? "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TeamIconActive.svg" : "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/TeamIcon.svg"} alt="Team Icon" />
      ),
    },
    {
      name: "Calendar",
      icon: (active) => (
        <TabItemIcon
          src={active ? "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CalenderIconActive.svg" : "https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/CalenderIcon.svg"}
          alt="Calendar Icon"
        />
      ),
    },
    {
      name: "Report",
      icon: (active) => (
        <BsGraphUpArrow
          style={{
            color: active ? "#319795" : "#4a5568",
            width: "12px",
            height: "12px",
            marginRight: "0.7rem",
          }}
        />
      ),
    },
  ];

  useEffect(() => {
    const handleResize = () => {
      setCollapsed(window.innerWidth <= 600);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <SidebarContainer collapsed={collapsed}>
      {!collapsed && ( // Only show the logo when not collapsed
        <LogoContainer onClick={() => dispatch(toggleSidebar())}>
          <LogoImage src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Centrix_Logo.svg" alt="CentrixHub Logo" />
        </LogoContainer>
      )}
      <Nav>
        <TabList>
          {tabs.map((tab) => (
            <TabItem
              key={tab.name}
              active={activeTab === tab.name}
              onClick={() => {
                dispatch(setActiveTab(tab.name));
                // Collapse the navbar only if the screen width is less than 600px
                if (window.innerWidth < 600) {
                  setCollapsed(true);
                }
              }}
            >
              {!collapsed && tab.icon(activeTab === tab.name)}
              {!collapsed && <TabText>{tab.name}</TabText>}
            </TabItem>
          ))}
        </TabList>
      </Nav>
      <Footer>
      {!collapsed && (
        <>
        <IconContainer>
          <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/MessageIcon.svg" alt="MessageIcon" />
          <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/NotificationIcon.svg" alt="MessageIcon" />
          <BiHelpCircle />
        </IconContainer>
        <UserProfile>
          <UserImage
            onClick={handleLogout}
            src="https://avatar.iran.liara.run/public/boy"
            alt="User"
          />
          <UserInfo>
            <UserName>{localStorage.getItem('name')}</UserName>
            <UserEmail>{localStorage.getItem('email')}</UserEmail>
          </UserInfo>
        </UserProfile>
        </>
      )}
      </Footer>
      {collapsed && (
        <BurgerIcon onClick={() => setCollapsed(!collapsed)}>
          ☰
        </BurgerIcon>
      )}
    </SidebarContainer>
  );
};

export default LeftSidebar;
