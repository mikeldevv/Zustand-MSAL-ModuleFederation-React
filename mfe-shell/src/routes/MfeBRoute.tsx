import React from "react";
import RemoteErrorBoundary from "../components/RemoteErrorBoundary";

const RemoteMfeB = React.lazy(() => import("mfeB/MfeBApp"));

const MfeBRoute: React.FC = () => {
  return (
    <RemoteErrorBoundary name="MFE B">
      <React.Suspense fallback={<div>Loading MFE B...</div>}>
        <RemoteMfeB />
      </React.Suspense>
    </RemoteErrorBoundary>
  );
};

export default MfeBRoute;
