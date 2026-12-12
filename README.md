# React Micro-frontend Architecture

A reference implementation of a federated React frontend with a host shell, two remote applications, shared UI state and Microsoft identity integration. This is a demonstration, not a production deployment.

## Architecture

```mermaid
flowchart LR
  U[Browser] --> S[Shell :3000]
  S --> A[Remote A :3001]
  S --> B[Remote B :3002]
  A --> H[Shell-exposed auth and theme hooks]
  B --> H
  H --> S
  S --> I[Microsoft Entra ID via MSAL]
```

| Component | Responsibility |
| --- | --- |
| mfe-shell | Routing, sign-in/sign-out, shared theme and authentication hooks |
| mfe-a / mfe-b | Federated UI modules |
| Module Federation | Runtime loading and shared singleton dependencies |
| Zustand | Shared theme state |
| MSAL | Browser authentication |
| Fluent UI | UI components |

## Local development

Use a compatible Node.js/npm environment. Each directory is a separate application with its own package manifest. In three terminals, run the following commands from the repository root:

```sh
cd mfe-a
npm ci
npm start
```

Repeat in mfe-b and mfe-shell. If a lockfile is unavailable, use npm install instead and review dependency resolution. Ensure the shell runs on port 3000 and the remotes on 3001 and 3002. Configure PORT locally if necessary.

For sign-in, register a development SPA in Microsoft Entra ID with the redirect URI expected by mfe-shell/src/auth/msalInstance.ts. Set REACT_APP_CLIENT_ID and REACT_APP_TENANT_ID in a local shell environment file. Never put client secrets in browser configuration. Open http://localhost:3000 and navigate to both remotes.

Run npm run build and npm test in each application to check the individual packages.

## Design decisions

- The shell owns routing and authentication, avoiding separate sign-in flows per remote.
- Shared React and Zustand singleton dependencies reduce duplicate runtime instances. This introduces version compatibility constraints and coupling that must be managed across releases.
- Runtime federation allows independently built bundles, but a remote outage or incompatible contract can affect the shell. Independent production deployment has not been demonstrated here.

## Validation roadmap

- Verify both remote entry points load and theme changes propagate.
- Exercise sign-in, sign-out and remote navigation with a dedicated test tenant.
- Add automated integration tests for remote availability and shared state.
- Externalise remote URLs and asset paths for non-local deployments.
- Review dependency compatibility and configuration hygiene before deployment.

Build and test execution has not been verified as part of this documentation refresh.

## Deployment configuration and resilience

Set these build-time variables in the process environment before running CRACO (local defaults are unchanged):

| Variable | Used by |
| --- | --- |
| MFE_A_REMOTE_URL | Shell; full remoteEntry.js URL |
| MFE_B_REMOTE_URL | Shell; full remoteEntry.js URL |
| MFE_SHELL_REMOTE_URL | Both remotes; full remoteEntry.js URL |
| MFE_A_PUBLIC_PATH | Remote A; asset base URL with trailing slash |
| MFE_B_PUBLIC_PATH | Remote B; asset base URL with trailing slash |

Use trusted HTTPS origins for deployment. These are build-time settings, not runtime discovery. Configure the MSAL redirect independently.

Each lazy remote route has an error boundary to retain shell navigation when a remote fails to load or render. Reloading retries the application; automatic recovery is not implemented. Logout event subscriptions are cleaned up on effect teardown.

From mfe-shell, run `npm test -- --watchAll=false --runInBand shellEvents.test RemoteErrorBoundary.test`. Also stop one remote, navigate to its route, verify shell navigation, restart the remote and reload. These checks have not yet been executed for this change.
