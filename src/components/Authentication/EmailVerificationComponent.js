import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { Button } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import { FaUserAlt, FaEnvelope, FaLock, FaRocket } from "react-icons/fa";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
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
  // ErrorText,
  EmailText,
  ResendLink,
  // FieldContainer,
  // Divider,
  // StyledTextField,
  Logo,
  ProgressBar,
  IndicatorSection,
  IndicatorHeader,
  TextSpan,
  NextButton,
  ParaText,
  ParaHeadText,
  RightLogo,
  SignUpPageLink,
  // UsernameFieldName,
  OverlayImage,
  // LoginwithGoogleText,
  // GoogleButton,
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
    left: 97.4%;
    bottom: -18px;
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

const EmailVerificationComponent = () => {
  const location = useLocation();
  const [email, setEmail] = useState(location.state?.email);
  const navigate = useNavigate();

  const handleResendEmail = async () => {
    try {
      const response = await axios.post(
        "https://dev-backend.centrixhub.ai/api/users/resendVerification",
        { email }
      );
      console.log("This is response of handleResendEmail", response);
      if (response.data.status === "success") {
        toast.success(
          "Verification email sent again. Please check your inbox."
        );
      } else {
        console.log("This is response of handleResendEmail", response);
        toast.error("Failed to resend verification email. Try again later.");
      }
    } catch (error) {
      console.error("Error resending verification email:", error);
      toast.error("Error resending verification email. Try again later.");
    }
  };

  useEffect(() => {
    if (location.state && location.state.email) {
      setEmail(location.state.email);
    } else {
      setEmail("shahzadaliarain2126@gmail.com");
    }
  }, [location.state]);

  const handleNext = async () => {
    try {
      const pathname = window.location.pathname;
      const token = pathname.split("/").pop();
      console.log("This is the token:", token);
      const response = await axios.get(
        `https://dev-backend.centrixhub.ai/api/users/verifyEmail/${token}`
      );

      if (response.data.status === "success") {
        toast.success("Email verified successfully!");
        navigate("/signup/create-password", {
          state: { token: response.data.result.token },
        });
      } else {
        toast.error("Email verification failed.");
      }
    } catch (error) {
      toast.error("There was an error verifying your email.");
    }
  };
  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <SignupContainer>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar
        closeOnClick
        pauseOnHover
      />
      <ContentContainer>
        
        <FormOuterContainer>
        <SignUpPageLink onClick={handleLogin}
        
        style={{ position: 'relative', top: '-16vh', left: '43vh' }}
        
        >
          <p>Login Here</p>
        </SignUpPageLink>
          <FormSection>
            <FormContent>
              <Logo>
                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Logo.svg" alt="CentrixHub Logo" />
              </Logo>
              <Title>Email Verification</Title>
              <EmailText>We sent the link to</EmailText>
              <Subtitle>
                <strong>{email}</strong>
              </Subtitle>
              <Subtitle>
                Didn’t get the email?{" "}
                <ResendLink onClick={handleResendEmail}>
                  Click to resend
                </ResendLink>
              </Subtitle>
              <NextButton onClick={handleNext}>Continue</NextButton>
            </FormContent>
          </FormSection>
        </FormOuterContainer>

        <ProgressBar>
          {[1, 2, 3, 4].map((step) => (
            <Step key={step} isCurrentStep={step === 2} />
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
  );
};

export default EmailVerificationComponent;
