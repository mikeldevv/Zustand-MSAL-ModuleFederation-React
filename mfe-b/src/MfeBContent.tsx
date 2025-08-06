import React from "react";
import { Title1, Text, Button } from "@fluentui/react-components";
import { useAuth } from "mfe_shell/useAuth";
import { requestShellLogout } from "./utils/emitToShell";


const MfeBContent = () => {
  const { isAuthenticated, displayName, email, roles } = useAuth();

  return (
    <div style={{ padding: "1rem" }}>
      <Title1>MFE-B</Title1>
      <Text size={500} style={{ marginTop: "1rem", display: "block" }}>
        Welcome to MFE B
      </Text>

      {isAuthenticated ? (
        <div>
          <Text size={400} block>
            <strong>Name:</strong> {displayName}
          </Text>
          <Text size={400} block>
            <strong>Email:</strong> {email}
          </Text>
          <Text size={400} block>
            <strong>Roles:</strong> {roles?.join(", ") || "None"}
          </Text>
          <Button
            onClick={requestShellLogout}
            appearance="secondary"
            style={{ marginTop: "1rem" }}
          >
            Sign Out
          </Button>
        </div>
      ) : (
        <Text size={400} block>
          You are unauthenticated.
        </Text>
      )}
    </div>
  );
};

export default MfeBContent;
