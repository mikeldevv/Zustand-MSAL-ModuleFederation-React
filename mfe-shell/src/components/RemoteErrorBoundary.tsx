import React from "react";

type Props = { name: string; children: React.ReactNode };
type State = { failed: boolean };

export default class RemoteErrorBoundary extends React.Component<Props, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <section role="alert">
          <h2>{this.props.name} is unavailable</h2>
          <p>The rest of the application remains available. Return home or reload to try again.</p>
          <button onClick={() => window.location.reload()}>Reload application</button>
        </section>
      );
    }
    return this.props.children;
  }
}
