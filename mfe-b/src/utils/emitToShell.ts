export const requestShellLogout = () => {
  window.dispatchEvent(new CustomEvent("shell:requestLogout"));
};
