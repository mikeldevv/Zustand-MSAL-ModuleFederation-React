# Overview
MFE-A is a microfrontend loaded by the shell app. It consumes shared Zustand store and MSAL auth state, and responds to changes like theme and auth status.

#  Features
- Consumes useThemeStore from shell

- Reacts to theme toggles from shell

- Displays welcome message and authenticated user name (if logged in)

- Styled using Fluent UI components

# Setup Instructions
```bash
cd mfe-a
npm install
npm start
```
# Module Federation
### Exposes
```js
{
    "./MfeAApp": "./src/MfeAApp", // Main component exposed to shell
}
```

### Remotes
```js
{
    mfe_shell: "mfe_shell@http://localhost:3000/remoteEntry.js",
}
```

# Folder Structure
```bash
src/
├── components/
│   └── MfeAContent.tsx     # UI content for MFE-A
├── App.tsx                 # Shell-mounted App
├── index.tsx               # Bootstrap

```

# Integration
- Relies on FluentProviderWrapper and useThemeStore from shell

- No local store; all state comes from mfe_shell

- No MSAL config needed

