import React from "react";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthRoute from "./components/AuthRoute";
import ResetPassword from "./pages/ResetPassword";
import ProposalEditor from "./pages/ProposalEditor";
import Analytics from "./pages/Analytics";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import AccountDetails from "./pages/AccountDetails";
import EmailVerification from "./pages/EmailVerification";
import CreatePassword from "./pages/CreatePassword";
import Welcome from "./pages/Welcome";
import Dashboard from "./pages/Dashboard";
import VerifyOTP from "./pages/VerifyOTP";

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route
          path="/login"
          element={
            <AuthRoute>
              <LoginPage />
            </AuthRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />


        <Route
          path="/proposal/proposal-editor"
          element={
            // <ProtectedRoute>
            <ProposalEditor />
            // </ProtectedRoute>
          }
        />
        <Route
          path="/proposal/analytics"
          element={
            // <ProtectedRoute>
            <Analytics />
            // </ProtectedRoute>
          }
        />
        <Route path="/signup/account-details" element={<AccountDetails />} />
        <Route path="/signup/:email/:token" element={<EmailVerification />} />
        <Route path="/signup/create-password" element={<CreatePassword />} />
        <Route path="/signup/welcome" element={<Welcome />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>
    </Router>
  );
};

export default App;
