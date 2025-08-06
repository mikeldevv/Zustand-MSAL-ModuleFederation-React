# Overview
MFE-B is a second microfrontend consumed by the shell. It accesses auth state from the shell and allows users to trigger a sign out from inside MFE-B (via custom DOM event).

# Features
- Displays user profile if authenticated

- Shows Unauthenticated if not logged in

- Emits sign-out request to shell (uses window.dispatchEvent)

- Uses theme state from shell

# Setup Instructions
```bash
cd mfe-b
npm install
npm start
```

# Module Federation
### Exposes
```js
{
    "./MfeBApp": "./src/MfeBApp", // Main component exposed to shell
}
```
### Remotes
```js
mfe_shell: "mfe_shell@http://localhost:3000/remoteEntry.js",
```

# Folder Structure
```bash
src/
├── components/
│   └── MfeBContent.tsx     # Profile UI and Sign Out button
├── App.tsx                 # Shell-mounted App
├── index.tsx               # Bootstrap
```

# Integration
- Uses useAuth and useThemeStore from shell

- Triggers shell:requestLogout event to initiate logout

- No local MSAL setup required

# Event Communication
MFE-B triggers this:
```ts
window.dispatchEvent(new CustomEvent("shell:requestLogout"));
```
Shell listens for it and performs the logout using useAuth.