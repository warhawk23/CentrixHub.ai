import React, { useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import { FaUserAlt, FaEnvelope, FaLock, FaRocket } from "react-icons/fa";

import axios from "axios";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import {
  SignupContainer,
  ContentContainer,
  FormOuterContainer,
  FormSection,
  FormContent,
  Title,
  Subtitle,
  ErrorText,
  FieldContainer,
  Divider,
  StyledTextField,
  Logo,
  ProgressBar,
  IndicatorSection,
  IndicatorHeader,
  TextSpan,
  ParaText,
  ParaHeadText,
  RightLogo,
  SignUpPageLink,
  UsernameFieldName,
  OverlayImage,
  LoginwithGoogleText,
  NextButton,
  GoogleButton,
} from "./AuthenticationStyles";
import { toast, ToastContainer } from "react-toastify";

const Step = styled.span`
  width: 20%;
  height: 4px;
  background: ${(props) => (props.isCurrentStep ? "#008080" : "#ddd")};
  border-radius: 2px;
  transition: background 0.3s;
`;

const IndicatorItem = styled.div`
  display: flex;
  align-items: center;
  font-size: 16px;
  color: ${(props) => (props.active ? "#008080" : "#ccc")};
  font-weight: ${(props) => (props.active ? "bold" : "normal")};
  margin-bottom: 20px;
  justify-content: flex-end;
  width: 100%;
  position: relative;

  &:not(:last-of-type)::after {
    content: "";
    position: absolute;
    left: 97.7%;
    bottom: -20px;
    width: 2px;
    height: 4vh;
    background-color: ${(props) => (props.active ? "#008080" : "#ccc")};
    transform: translateX(-50%);
  }

  @media (min-width: 1282px) {
    &:not(:last-of-type)::after {
      height: 3.1vh;
      position: absolute;
      left: 97%;
    }
  }

  @media (max-width: 600px) {
    font-size: 14px;
    margin-bottom: 15px;
    &:not(:last-of-type)::after {
      bottom: -15px;
      height: 20px;
    }
  }
`;
const IconWrapper = styled.div`
  margin-left: 10px;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #fff;
  border: 1px solid ${(props) => (props.active ? "#008080" : "#ccc")};
  color: ${(props) => (props.active ? "#008080" : "#ccc")};
  border-radius: 10%;
`;

const AccountDetailsComponent = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [profileType, setProfileType] = useState("");
  const [errors, setErrors] = useState({
    username: "",
    email: "",
    profileType: "",
    general: "",
  });
  const navigate = useNavigate();

  const handleFieldChange = (field, value) => {
    if (field === "username") setUsername(value);
    if (field === "email") setEmail(value);
    if (field === "profileType") setProfileType(value);

    setErrors((prevErrors) => ({ ...prevErrors, [field]: "" }));
  };

  const validateStepOne = () => {
    const newErrors = {};
    let allFieldsEmpty = !username && !email && !profileType;

    if (allFieldsEmpty) {
      newErrors.general = "All fields are required";
    } else {
      if (!username) {
        newErrors.username = "Username is required";
      }

      if (!email) {
        newErrors.email = "Email is required";
      } else if (!email.includes("@")) {
        newErrors.email = "Email should contain '@'";
      } //  else if (!email.endsWith("@idevo.com")) {
      //   newErrors.email =
      //     "Email domain should be 'idevo.com' (e.g., username@idevo.com)";
      // }

      if (!profileType) {
        newErrors.profileType = "Profile type is required";
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return false;
    }

    setErrors({});
    return true;
  };

  const handleNext = async () => {
    if (validateStepOne()) {
      try {
        const response = await axios.post("https://dev-backend.centrixhub.ai/api/users", {
          username,
          email,
          type: profileType,
        });

        if (response.data.status === "success") {
          navigate("/signup/:email/:token", { state: { email } });
        }
      } catch (error) {
        setErrors(error);
        toast.error(error.response.data.error)
      }
    }
  };
  // if (validateStepOne()) {
  //   navigate("/signup/:email/:token");
  // }

  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <>
    <ToastContainer/>
    <SignupContainer>
      <ContentContainer>
        
        <FormOuterContainer>
        <SignUpPageLink onClick={handleLogin}
        
        style={{ position: 'relative', top: '3vh', left: '43vh' }}
        
        >
          <p>Login Here</p>
        </SignUpPageLink>
          <FormSection>
            <FormContent>
              <Logo>
                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Logo.svg" alt="CentrixHub Logo" />
              </Logo>
              <Title>Create a Free Account</Title>
              <Subtitle>Let's get things done smarter and faster.</Subtitle>
              {errors.general && <ErrorText>{errors.general}</ErrorText>}
              <FieldContainer>
                <UsernameFieldName>Username</UsernameFieldName>
                <StyledTextField
                  variant="outlined"
                  fullWidth
                  value={username}
                  onChange={(e) =>
                    handleFieldChange("username", e.target.value)
                  }
                  error={!!errors.username}
                  helperText={errors.username}
                />
              </FieldContainer>
              <FieldContainer>
                <UsernameFieldName>Email</UsernameFieldName>
                <StyledTextField
                  variant="outlined"
                  fullWidth
                  value={email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                  error={!!errors.email}
                  helperText={errors.email}
                />
              </FieldContainer>
              <FieldContainer>
                <UsernameFieldName>Profile Type</UsernameFieldName>
                <StyledTextField
                  variant="outlined"
                  fullWidth
                  value={profileType}
                  onChange={(e) =>
                    handleFieldChange("profileType", e.target.value)
                  }
                  error={!!errors.profileType}
                  helperText={errors.profileType}
                />
              </FieldContainer>

              <Divider>
                <span>OR</span>
              </Divider>
              <GoogleButton
                variant="outlined"
                startIcon={<img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/GoogleIcon.svg" alt="Google Icon" />}
                fullWidth
              >
                <LoginwithGoogleText>Login with Gmail</LoginwithGoogleText>
              </GoogleButton>

              <NextButton onClick={handleNext}>Continue</NextButton>
            </FormContent>
          </FormSection>
        </FormOuterContainer>

        <ProgressBar>
          {[1, 2, 3, 4].map((step) => (
            <Step key={step} isCurrentStep={step === 1} />
          ))}
        </ProgressBar>

        <IndicatorSection>
          <IndicatorHeader>
            <RightLogo>
              <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/logo2.svg" alt="CentrixHub Logo" />
            </RightLogo>
          </IndicatorHeader>
          <IndicatorItem active>
            <TextSpan>
              <ParaHeadText>Your details</ParaHeadText>
              <ParaText>Provide Your Account details</ParaText>
            </TextSpan>
            <IconWrapper active>
              <FaUserAlt />
            </IconWrapper>
          </IndicatorItem>
          <IndicatorItem>
            <TextSpan>
              <ParaHeadText>Verify Your Email</ParaHeadText>
              <ParaText>Verify Account via link</ParaText>
            </TextSpan>
            <IconWrapper>
              <FaEnvelope />
            </IconWrapper>
          </IndicatorItem>
          <IndicatorItem>
            <TextSpan>
              <ParaHeadText>Setup Password</ParaHeadText>
              <ParaText>Create a secure password</ParaText>
            </TextSpan>
            <IconWrapper>
              <FaLock />
            </IconWrapper>
          </IndicatorItem>
          <IndicatorItem>
            <TextSpan>
              <ParaHeadText>Welcome to CentrixHub</ParaHeadText>
              <ParaText>Explore our site today</ParaText>
            </TextSpan>
            <IconWrapper>
              <FaRocket />
            </IconWrapper>
          </IndicatorItem>
          <OverlayImage src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/OverlayImage.svg" alt="Overlay Image" />
        </IndicatorSection>
      </ContentContainer>
    </SignupContainer>
    </>
  );
};

export default AccountDetailsComponent;
