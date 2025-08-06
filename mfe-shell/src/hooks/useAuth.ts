import { useMsal } from "@azure/msal-react";
import { useCallback, useEffect } from "react";
import { useAuthStore } from "../store/useAuthStore";
import type { AccountInfo } from "@azure/msal-browser";

export const useAuth = () => {
  const { instance, accounts } = useMsal();
  const { isAuthenticated, displayName, email, roles, setAuthState, resetAuthState } = useAuthStore();

  const login = useCallback(() => {
    instance.loginRedirect();
  }, [instance]);

  const logout = useCallback(() => {
    instance.logoutRedirect();
    resetAuthState();
  }, [instance, resetAuthState]);

  useEffect(() => {
    if (accounts.length > 0) {
      const account: AccountInfo = accounts[0];
      setAuthState({
        isAuthenticated: true,
        displayName: account.name,
        email: account.username,
        roles: [],
      });
    }
  }, [accounts, setAuthState]);

  return {
    isAuthenticated,
    displayName,
    email,
    roles,
    login,
    logout,
  };
};
