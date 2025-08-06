import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import { Button, Text } from "@fluentui/react-components";
import { useThemeStore } from "./store/useThemeStore";
import { FluentProviderWrapper } from "./components/FluentProviderWrapper";
import { useAuth } from "./hooks/useAuth";
import { listenForLogoutRequestFromMFE } from "./utils/shellEvents";

import MfeARoute from "./routes/MfeARoute";
import MfeBRoute from "./routes/MfeBRoute";

const App = () => {
  const { theme, setTheme } = useThemeStore();
  const { isAuthenticated, displayName, login, logout } = useAuth();

  const toggleTheme = () => setTheme(theme === "light" ? "dark" : "light");

  useEffect(() => {
  listenForLogoutRequestFromMFE(() => {
    logout();
  });
}, [logout]);

  return (
    <FluentProviderWrapper>
      <Router>
        <div style={{ padding: 24 }}>
          <Text size={700}>Shell App - Theme: {theme}</Text>
          <div style={{ margin: "1rem 0" }}>
            <Button onClick={toggleTheme} style={{ marginRight: 12 }}>
              Toggle Theme
            </Button>
            <Link to="/">
              <Button>Home</Button>
            </Link>
            <Link to="/mfe-a" style={{ marginRight: 12 }}>
              <Button>Go to MFE-A</Button>
            </Link>
            <Link to="/mfe-b">
              <Button>Go to MFE-B</Button>
            </Link>

            {!isAuthenticated ? (
              <Button onClick={login} appearance="primary">
                Sign In
              </Button>
            ) : (
              <>
                <Text size={400} style={{ marginLeft: 12 }}>
                  Hello, {displayName}
                </Text>
                <Button
                  onClick={logout}
                  appearance="secondary"
                  style={{ marginLeft: 12 }}
                >
                  Sign Out
                </Button>
              </>
            )}
          </div>

          <Routes>
            <Route path="/" element={<p>Welcome to the Shell App</p>} />
            <Route path="/mfe-a" element={<MfeARoute />} />
            <Route path="/mfe-b" element={<MfeBRoute />} />
          </Routes>
        </div>
      </Router>
    </FluentProviderWrapper>
  );
};

export default App;
