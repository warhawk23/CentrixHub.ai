import { FaSearch } from "react-icons/fa";
import { BiBell, BiEnvelope } from "react-icons/bi";
import React, { useEffect } from "react";
import styled from "styled-components";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const Container = styled.div`
  display: flex;
  align-items: center;
  font-family: Roboto;
  padding: 0.2rem 0;
  gap: 0.5rem; /* Equivalent to space-x-2 */
`;

const SearchWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0.7rem 1rem; /* Equivalent to px-1 py-1 */
  gap: 1rem; /* Equivalent to space-x-4 */
  // background-color: rgba(250, 204, 255, 0.5); /* Light pink background */
  background: #f2f4f8;

  border-radius: 9999px; /* Fully rounded */
`;

const SearchInput = styled.input`
  flex-grow: 1;
  color: rgba(55, 65, 81, 1); /* Dark gray text color */
  background: transparent;
  border: none; /* No border */
  outline: none; /* Remove outline */

  &::placeholder {
    color: rgba(156, 163, 175, 1); /* Placeholder color */
  }
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  padding: 0.7rem 1rem; /* Equivalent to px-4 py-1 */
  gap: 1rem; /* Equivalent to space-x-4 */
  background: #f2f4f8;

  border-radius: 9999px; /* Fully rounded */
`;

const StyledBell = styled(BiBell)`
  font-size: 1.25rem; /* Equivalent to text-xl */
  color: rgba(55, 65, 81, 1); /* Dark gray color */
  cursor: pointer; /* Pointer on hover */
`;

const StyledEnvelope = styled(BiEnvelope)`
  font-size: 1.25rem; /* Equivalent to text-xl */
  color: rgba(55, 65, 81, 1); /* Dark gray color */
  cursor: pointer; /* Pointer on hover */
`;

const SearchField = () => {
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      const response = await axios.post(
        "https://dev-backend.centrixhub.ai/api/users/logout"
      );
      if (response.data.status === "success") {
        console.log("successfully Logout ");
        navigate("/login", {});
      }
    } catch (error) {
      console.error(error);
    }
  };
  const handleBeforeUnload = () => {
    handleLogout();
    localStorage.removeItem("name");
    localStorage.removeItem("email");
  };

  // useEffect(() => {
  //   window.addEventListener("beforeunload", handleBeforeUnload);
  //   return () => {
  //     window.removeEventListener("beforeunload", handleBeforeUnload);
  //   };
  // }, []);
  return (
    <Container>
      <SearchWrapper>
        <FaSearch style={{ color: "rgba(75, 85, 99, 1)" }} />
        <SearchInput type="text" placeholder="Search" />
      </SearchWrapper>
      <IconWrapper
        onClick={() => {
          handleLogout();
          localStorage.removeItem("name");
          localStorage.removeItem("email");
        }}
      >
        <StyledBell />
        <StyledEnvelope />
      </IconWrapper>
    </Container>
  );
};

export default SearchField;
