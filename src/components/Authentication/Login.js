import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { useDispatch } from "react-redux"; // Import Redux dispatch
import { login } from "../../store/authSlice"; // Import the login action
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { Typography, InputAdornment, IconButton } from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  MainContainer,
  ContentContainer,
  FormOuterContainer,
  FormContainer,
  ImageContainer,
  SignUpPageLink,
  FormContent,
  Logo,
  FormTitle,
  NormalText,
  UsernameFieldName,
  ForgotPasswordLinkText,
  PasswordFieldName,
  LoginwithGoogleText,
  StyledTextField,
  StyledButton,
  GoogleButton,
  StyledLink,
  DividerText,
  FieldContainer,
  LabelLinkContainer,
  OverlayImage,
  OverlayLogo,
} from "./AuthenticationStyles";
import { useAuth0 } from "@auth0/auth0-react";
// import { getClientEmail, getClientName } from "../../store/usernameSlice";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({
    general: "",
    username: "",
    password: "",
  });
  const navigate = useNavigate();
  const {user, logout} = useAuth0();
  const dispatch = useDispatch(); // Initialize Redux dispatch
  const handleClickShowPassword = () => setShowPassword((prev) => !prev);

  console.log('user', user)
  const handleForgotPassword = async () => {
    if (!username) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        username: "Please enter your email to reset the password",
      }));
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        "https://dev-backend.centrixhub.ai/api/users/forgetPassword",
        {
          email: username,
        }
      );
      if (response.data.status === "success") {
        const token = response.data.result.token;
        toast.success("Password reset email sent!");
        navigate("/verify-otp", {
          state: { token, email: username }, // Pass the token as state
        });
      }
    } catch (error) {
      setErrors({
        general: error.response?.data?.message || "Failed to send reset email.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = () => {
    navigate("/signup/account-details");
  };

  const handleLogin = async () => {
  // 🔹 Skip API validation — just set a dummy user
  const fakeUser = {
    username: "Test User",
    email: "test@example.com",
    _id: "12345",
  };

  // Store fake user in localStorage (so rest of app works)
  localStorage.setItem("name", fakeUser.username);
  localStorage.setItem("email", fakeUser.email);
  localStorage.setItem("senderId", fakeUser._id);

  // Dispatch to Redux
  dispatch(login(fakeUser));

  // Success toast + navigate
  toast.success("Login successful!", {
    autoClose: 1000,
    onClose: () => navigate("/dashboard"),
  });
};
  const handleFieldChange = (field) => (e) => {
    const value = e.target.value;
    setErrors((prevErrors) => ({
      ...prevErrors,
      [field]: "",
    }));

    if (field === "username") {
      setUsername(value);
    } else if (field === "password") {
      setPassword(value);
    }
  };

  return (
    <MainContainer>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar
        closeOnClick
        pauseOnHover
        style={{ width: "100%" }}
      />
      <ContentContainer>
        
        <FormOuterContainer>
        <SignUpPageLink onClick={handleSignup}
        
        style={{ position: 'relative', top: '0vh', left: '43vh' }}
        >
        
          <p>Signup Here</p>
        </SignUpPageLink>
          <FormContainer>
            <FormContent>
              <Logo>
                <img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/Logo.svg" alt="Logo" />
              </Logo>
              <FormTitle variant="h6">Login</FormTitle>
              <NormalText>Let's get things done smarter and faster.</NormalText>

              {errors.general && (
                <Typography
                  color="error"
                  variant="body2"
                  align="center"
                  gutterBottom
                >
                  {errors.general}
                </Typography>
              )}
              <FieldContainer>
                <Typography variant="body2">
                  <UsernameFieldName>Username or Email</UsernameFieldName>
                </Typography>
                <StyledTextField
                  variant="outlined"
                  fullWidth
                  value={username}
                  onChange={handleFieldChange("username")}
                  error={!!errors.username}
                  helperText={errors.username}
                />
              </FieldContainer>
              <FieldContainer>
                <LabelLinkContainer>
                  <Typography variant="body2">
                    <PasswordFieldName>Password</PasswordFieldName>
                  </Typography>
                  <StyledLink onClick={handleForgotPassword}>
                    <ForgotPasswordLinkText>
                      Forgot your password?
                    </ForgotPasswordLinkText>
                  </StyledLink>
                </LabelLinkContainer>
                <StyledTextField
                  variant="outlined"
                  fullWidth
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={handleFieldChange("password")}
                  error={!!errors.password}
                  helperText={errors.password}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={handleClickShowPassword}
                          edge="end"
                        >
                          {showPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </FieldContainer>

              <StyledButton variant="contained" fullWidth onClick={handleLogin}>
                Login
              </StyledButton>

              <DividerText>OR</DividerText>

              <GoogleButton
              onClick={(e)=>logout()}
                variant="outlined"
                startIcon={<img src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/GoogleIcon.svg" alt="Google Icon" />}
                fullWidth
              >
                <LoginwithGoogleText>Login with Gmail</LoginwithGoogleText>
              </GoogleButton>
            </FormContent>
          </FormContainer>
        </FormOuterContainer>
        <ImageContainer>
          <OverlayImage
            src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/OverlayImage.svg"
            // src="https://s3-alpha-sig.figma.com/img/a260/f84e/f9724a4f59da8e2a71708f3bf0e9d52a?Expires=1731888000&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4&Signature=EQDfpiIS7GEJamMz2e9z0732nkw2BZmeaA1Xf9BggECugWCuAC0Cg4Ok8HcW1LppClOM-NLRaH9okFDIPHZoIUNXN3qHFNZUHdlz3vlrCaBldxLsX1jXTI7Q0WxAh5NcixGuHKP-4QiZZ7cFr4f~uWeavY1FNPGVTfG15v4u-4mrKyVlVk7sdlMY3MnVnV3x4FeoFJg4zQuuV7NJJc3BW63IA5TVhWUIZMcuTxersU0sMH~nlGMAuh6h9aStM~OrPOe597Wh8D7eth9WaW1sueqx548HSmeXJTEfDt4UuG-6oXIkQ5SEQsZJZVC6xE7cb6RRUwIoUwQlrL8jdp3VEw__"
            alt="Overlay Image"
          />
          <OverlayLogo src="https://centrix-dev-assets.s3.ap-northeast-1.amazonaws.com/logo2.svg" alt="Floating Logo" />
        </ImageContainer>
      </ContentContainer>
    </MainContainer>
  );
};

export default Login;
