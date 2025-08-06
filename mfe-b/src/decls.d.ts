declare module "mfe_shell/useAuth" {
  export const useAuth: () => {
    isAuthenticated: boolean;
    displayName?: string;
    email?: string;
    roles?: string[];
    login: () => void;
    logout: () => void;
  };
}
