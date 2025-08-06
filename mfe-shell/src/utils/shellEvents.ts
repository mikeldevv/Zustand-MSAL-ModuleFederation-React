export const listenForLogoutRequestFromMFE = (handleLogout: () => void) => {
  window.addEventListener("shell:requestLogout", () => {
    handleLogout();
  });
};
