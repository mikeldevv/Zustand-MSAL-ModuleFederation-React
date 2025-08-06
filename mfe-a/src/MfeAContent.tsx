import React from "react";
import { Title1, Text } from "@fluentui/react-components";
import { useAuth } from "mfe_shell/useAuth";

const MfeAContent = () => {
  const { isAuthenticated, displayName } = useAuth();

  return (
    <div style={{ padding: "1rem" }}>
      <Title1>MFE-A</Title1>
      <Text size={500} style={{ marginTop: "1rem", display: "block" }}>
        Welcome to MFE A
      </Text>
      <Text size={400} style={{ marginTop: "0.5rem", display: "block" }}>
        {isAuthenticated
          ? `You are authenticated as: ${displayName}`
          : "You are unauthenticated"}
      </Text>
    </div>
  );
};

export default MfeAContent;
