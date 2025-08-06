#  Overview

This is the Shell Application that orchestrates and hosts multiple Microfrontends (MFEs) using Webpack Module Federation, React, TypeScript, Zustand, MSAL, and Fluent UI. It provides global services such as theme switching and authentication, and exposes shared state via Module Federation.

#  Features

- Loads MFEs dynamically using Webpack Module Federation

- Manages MSAL authentication (Sign In / Sign Out)

- Shares authentication state across MFEs

- Manages global theme and propagates it to MFEs

- Provides a single source of truth for shared state (Zustand)

- Wraps the entire app with Fluent UI’s `FluentProvider`


#  Tech Stack

- React (with CRA + TypeScript)

- Webpack Module Federation

- Zustand (shared via MF)

- MSAL for Azure AD Authentication

- Fluent UI (v9)

#  Setup Instructions

```bash
cd mfe-shell
npm install
npm start
```
Make sure to provide the following environment variables in your .env file:

```env
REACT_APP_CLIENT_ID=<your-azure-client-id>
REACT_APP_TENANT_ID=<your-azure-tenant-id>
```

## Localhost Dev Setup
- Shell: `http://localhost:3000`

- MFE-A: `http://localhost:3001`

- MFE-B: `http://localhost:3002`

---
# Module Federation

## Exposes

   
```js
 {
    "./useThemeStore": "./src/store/useThemeStore.ts", // Zustand store for theme
    "./useAuth": "./src/hooks/useAuth.ts", // Shared MSAL auth hook
 }
 ```

 ## Remotes
 ```js
 {
    mfeA: "mfeA@http://localhost:3001/remoteEntry.js",
    mfeB: "mfeB@http://localhost:3002/remoteEntry.js",
 }
 ```

## Folder Structure
```graphql
src/
├── auth/                   # MSAL configuration and context
├── components/             # Shared UI components
├── hooks/                  # Custom hooks (useAuth, etc.)
├── routes/                 # Remote MFE routes
├── store/                  # Zustand store
├── utils/                  # Shell-to-MFE event bridge
├── App.tsx                 # Shell app entry
├── index.tsx               # Bootstrap with MsalProvider
```

## Demo Flow
1. Launch shell and MFEs

2. Sign in via MSAL in shell

3. Navigate to MFE-A — see display name passed via shared store

4. Navigate to MFE-B — see Sign Out button triggering shell logout

5. Toggle light/dark theme — reflects across all MFEs


# Bonus

###  Azure AD Configuration (Microsoft Entra)

To enable login with Azure AD:

1. **Go to Azure Portal** → [https://portal.azure.com](https://portal.azure.com)
2. Navigate to **Microsoft Entra ID** → **App registrations**
3. Click **New registration**
    - Name: `$name$`
    - Redirect URI: `http://localhost:3000/`
    - In Redirect URI, Make sure to select Single-page application (SPA) then put your URI
4. Once created, go to the app overview:
    - Copy the **Client ID**
    - Copy the **Tenant ID**

5. **Configure  `.env.local`**:

```env
    REACT_APP_CLIENT_ID=your-client-id
    REACT_APP_TENANT_ID=your-tenant-id
```

---


