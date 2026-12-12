export const listenForLogoutRequestFromMFE = (handleLogout: () => void) => {
  const listener = () => handleLogout();
  window.addEventListener("shell:requestLogout", listener);
  return () => window.removeEventListener("shell:requestLogout", listener);
};
