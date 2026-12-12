import React from "react";
import RemoteErrorBoundary from "../components/RemoteErrorBoundary";

const RemoteMfeA = React.lazy(() => import("mfeA/MfeAApp"));

const MfeARoute: React.FC = () => {
  return (
    <RemoteErrorBoundary name="MFE A">
      <React.Suspense fallback={<div>Loading MFE A...</div>}>
        <RemoteMfeA />
      </React.Suspense>
    </RemoteErrorBoundary>
  );
};

export default MfeARoute;
