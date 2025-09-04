import React from "react";
import { Provider } from "react-redux";
import ReactDOM from "react-dom/client";
import { Auth0Provider } from '@auth0/auth0-react';
import "./index.css";

import App from "./App";
import store from "./store/index";
ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <Auth0Provider
    domain="dev-6dgnu0itjb3nbzu3.us.auth0.com"
    clientId="A0ru8g19b11XVgZBfAmt4d8zEtOhWI86"
    authorizationParams={{
      redirect_uri: window.location.origin
    }}
  >
    <App />
    </Auth0Provider>
  </Provider>
);
