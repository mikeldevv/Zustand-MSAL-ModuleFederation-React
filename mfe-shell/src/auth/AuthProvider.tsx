import React from "react";
import { MsalProvider } from "@azure/msal-react";
import { msalInstance } from "./msalInstance";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return <MsalProvider instance={msalInstance}>{children}</MsalProvider>;
};
