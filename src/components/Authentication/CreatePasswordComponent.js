import React, { useState } from "react";
import styled from "styled-components";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import { InputAdornment, IconButton } from "@mui/material";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";
import { FaUserAlt, FaEnvelope, FaLock, FaRocket } from "react-icons/fa";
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

  /* Add the line only for items that are not the last one */
  &:not(:last-of-type)::after {
    content: "";
    position: absolute;
    left: 97.2%;
    bottom: -20px;
    width: 2px;
    height: 3.5vh;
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

const CreatePasswordComponent = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const location = useLocation();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({
    password: "",
    confirmPassword: "",
  });
  // const [token, setToken] = useState( || "");
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");
  const handleFieldChange = (field, value) => {
    if (field === "password") setPassword(value);
    if (field === "confirmPassword") setConfirmPassword(value);
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);
  const toggleConfirmPasswordVisibility = () =>
    setShowConfirmPassword(!showConfirmPassword);

  const validatePassword = () => {
    const errors = {};
    if (!password) {
      errors.password = "Password is required";
    } else if (password.length < 8) {
      errors.password = "Password must be at least 8 characters long";
    } else if (!/[A-Za-z]/.test(password)) {
      errors.password = "Password should contain at least 1 letter";
    } else if (!/\d/.test(password)) {
      errors.password = "Password should contain at least 1 digit";
    } else if (/[^A-Za-z\d]/.test(password)) {
      errors.password = "Password should only contain letters and digits";
    }

    if (!confirmPassword) {
      errors.confirmPassword = "Please confirm your password";
    } else if (confirmPassword !== password) {
      errors.confirmPassword = "Passwords do not match";
    }

    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // const handleNext = () => {
  //   if (validatePassword()) {
  //     navigate("/signup/welcome");
  //   }
  // };
  const handleNext = async () => {
    if (validatePassword()) {
      setLoading(true);
      setApiError("");
      try {
        const token = location.state?.token;
        const response = await axios.post(
          "https://dev-backend.centrixhub.ai/api/users/setPassword",
          {
            token,
            password,
          }
        );
        if (response.data.status === "success") {
          navigate("/signup/welcome");
        }
      } catch (error) {
        setApiError(
          error.response?.data?.message ||
            "An error occurred. Please try again."
        );
      } finally {
        setLoading(false);
      }
    }
  };
  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <SignupContainer>
      <ContentContainer>
       
        <FormOuterContainer>
        <SignUpPageLink onClick={handleLogin} 
        
        style={{ position: 'relative', top: '-8vh', left: '43vh' }}
        
        >
          <p>Login Here</p>
        </SignUpPageLink>
          <FormSection>
            <FormContent>
              <Logo>
                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Logo.svg" alt="CentrixHub Logo" />
              </Logo>
              <Title>Create Password</Title>
              <Subtitle>Let's get things done smarter and faster.</Subtitle>

              <FieldContainer>
                <UsernameFieldName>Enter Password</UsernameFieldName>
                <StyledTextField
                  variant="outlined"
                  fullWidth
                  value={password}
                  onChange={(e) =>
                    handleFieldChange("password", e.target.value)
                  }
                  type={showPassword ? "text" : "password"}
                  error={!!errors.password}
                  helperText={errors.password}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={togglePasswordVisibility}>
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </FieldContainer>

              <FieldContainer>
                <UsernameFieldName>Re-enter Password</UsernameFieldName>
                <StyledTextField
                  variant="outlined"
                  fullWidth
                  value={confirmPassword}
                  onChange={(e) =>
                    handleFieldChange("confirmPassword", e.target.value)
                  }
                  type={showConfirmPassword ? "text" : "password"}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton onClick={toggleConfirmPasswordVisibility}>
                          {showConfirmPassword ? (
                            <VisibilityOff />
                          ) : (
                            <Visibility />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </FieldContainer>

              <NextButton onClick={handleNext}>Continue</NextButton>
            </FormContent>
          </FormSection>
        </FormOuterContainer>

        <ProgressBar>
          {[1, 2, 3, 4].map((step) => (
            <Step key={step} isCurrentStep={step === 3} />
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

          <IndicatorItem active>
            <TextSpan>
              <ParaHeadText>Verify Your Email</ParaHeadText>
              <ParaText>Verify Account via link</ParaText>
            </TextSpan>
            <IconWrapper active>
              <FaEnvelope />
            </IconWrapper>
          </IndicatorItem>

          <IndicatorItem active>
            <TextSpan>
              <ParaHeadText>Setup Password</ParaHeadText>
              <ParaText>Create a secure password</ParaText>
            </TextSpan>
            <IconWrapper active>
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
  );
};

export default CreatePasswordComponent;
