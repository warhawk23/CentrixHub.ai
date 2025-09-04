import React, { useState } from "react";
import axios from "axios";
import { Typography } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import {
  MainContainer,
  ContentContainer,
  FormOuterContainer,
  FormContainer,
  ImageContainer,
  OTPContainer,
  OTPInput,
  Logo,
  ResendLink,
  ResendLinkContainer,
  SignUpPageLink,
  FormContent,
  StyledButton,
  GoogleButton,
  DividerText,
  OverlayImage,
  OverlayLogo,
} from "./AuthenticationStyles";

const VerifyOtp = () => {
  const [otp, setOtp] = useState(["", "", "", "", ""]);
  const [errors, setErrors] = useState({});
  const location = useLocation();
  const navigate = useNavigate();
  const loginEmail = location.state?.email;
  const [token, setToken] = useState(location.state?.token || "");
  const handleOTPChange = (element, index) => {
    const value = element.value.replace(/[^0-9]/g, "");
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < otp.length - 1) {
      document.getElementById(`otp-input-${index + 1}`).focus();
    }
    if (!value && index > 0) {
      document.getElementById(`otp-input-${index - 1}`).focus();
    }
  };

  // const handleContinueOtp = async () => {
  //   const enteredOtp = otp.join("");
  //   if (!enteredOtp) {
  //     setErrors({ otp: "OTP is required" });
  //     return;
  //   }

  //   try {
  //     console.log(token);
  //     console.log(enteredOtp);
  //     const response = await axios.post(
  //       "http://localhost:5000/api/users/verifyOtp",
  //       {
  //         token,
  //         enteredOtp,
  //       }
  //     );

  //     if (response.data.status === "success") {
  //       toast.success("OTP verified successfully!");
  //       navigate("/reset-password", {
  //         state: { token: response.data.result.token },
  //       });
  //     } else {
  //       toast.error("OTP verification failed. Please try again.");
  //     }
  //   } catch (error) {
  //     toast.error("OTP verification failed. Please try again.");
  //     setErrors({
  //       otp: error.response?.data?.message || "OTP verification failed",
  //     });
  //   }
  // };
  const handleContinueOtp = async () => {
    const enteredOtp = Number(otp.join("")); // Combine OTP digits into a single string
    if (!enteredOtp) {
      setErrors({ otp: "OTP is required" });
      return;
    }

    try {
      console.log("Token being sent:", token);
      console.log("Type of Entered OTP:", typeof enteredOtp);

      const response = await axios.post(
        "https://dev-backend.centrixhub.ai/api/users/verifyOtp",
        {
          token,
          otp: enteredOtp,
        }
      );

      console.log("API Response:", response.data);

      if (response.data.status === "success") {
        console.log(
          "Type of token which is being sent to next page",
          typeof response.data.result.token
        );
        toast.success("OTP verified successfully!");
        navigate("/reset-password", {
          state: { token: response.data.result.token },
        });
      } else {
        toast.error("OTP verification failed. Please try again.");
      }
    } catch (error) {
      console.error("Error during OTP verification:", error.response?.data);
      toast.error("OTP verification failed. Please try again.");
      setErrors({
        otp: error.response?.data?.message || "OTP verification failed",
      });
    }
  };

  const handleResendOtp = async () => {
    setOtp(["", "", "", "", ""]);
    setErrors("");
    try {
      const response = await axios.post(
        "https://dev-backend.centrixhub.ai/api/users/resendOtp",
        { email: loginEmail }
      );

      if (response.data.status === "success") {
        const updatedToken = response.data.result.token;
        console.log(updatedToken);
        toast.success("OTP sent again. Please check your email.");
        setToken(updatedToken);
      } else {
        toast.error("Failed to resend OTP. Please try again.");
      }
    } catch (error) {
      toast.error("Error resending OTP. Try again later.");
    }
  };

  const maskEmail = (email) => {
    const [localPart, domain] = email.split("@");
    const maskedLocalPart =
      localPart.slice(0, -2).replace(/./g, "*") + localPart.slice(-2);
    return `${maskedLocalPart}@${domain}`;
  };
  const handleSignup = () => {
    navigate("/signup/account-details");
  };

  return (
    <MainContainer>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar
        closeOnClick
        pauseOnHover
      />
      <ContentContainer>
       
        <FormOuterContainer>
        <SignUpPageLink onClick={handleSignup}
        
        style={{ position: 'relative', top: '-6vh', left: '43vh' }}
        
        
        >
          <p>Signup Here</p>
        </SignUpPageLink>
          <FormContainer>
            <FormContent>
              <Logo>
                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Logo.svg" alt="Logo" />
              </Logo>
              <Typography variant="h5">Verify OTP</Typography>
              <Typography
                variant="body2"
                style={{
                  marginTop: "15px",
                  marginBottom: "15px",
                  textAlign: "center",
                }}
              >
                Enter the OTP sent to {maskEmail(loginEmail)}
              </Typography>
              <OTPContainer>
                {otp.map((digit, index) => (
                  <OTPInput
                    key={index}
                    id={`otp-input-${index}`}
                    variant="outlined"
                    value={digit}
                    onChange={(e) => handleOTPChange(e.target, index)}
                    inputProps={{ maxLength: 1 }}
                    error={!!errors.otp}
                  />
                ))}
              </OTPContainer>
              {errors.otp && (
                <Typography color="error" variant="body2">
                  {errors.otp}
                </Typography>
              )}
              <ResendLinkContainer>
                <Typography color="rgba(130, 130, 130, 1)" variant="body2">
                  Didn’t get the code?{" "}
                  <ResendLink onClick={handleResendOtp}>
                    Click to resend
                  </ResendLink>
                </Typography>
              </ResendLinkContainer>
              <StyledButton
                variant="contained"
                fullWidth
                onClick={handleContinueOtp}
              >
                Continue
              </StyledButton>
              <DividerText>OR</DividerText>
              <GoogleButton
                variant="outlined"
                startIcon={<img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/GoogleIcon.svg" alt="Google Icon" />}
                fullWidth
              >
                Login with Gmail
              </GoogleButton>
            </FormContent>
          </FormContainer>
        </FormOuterContainer>
        <ImageContainer>
          <OverlayImage src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/OverlayImage.svg" alt="Overlay Image" />
          <OverlayLogo src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/logo2.svg" alt="Floating Logo" />
        </ImageContainer>
      </ContentContainer>
    </MainContainer>
  );
};

export default VerifyOtp;
