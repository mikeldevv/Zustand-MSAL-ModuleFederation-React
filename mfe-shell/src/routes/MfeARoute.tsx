import React from "react";

const RemoteMfeA = React.lazy(() => import("mfeA/MfeAApp"));

const MfeARoute: React.FC = () => {
  return (
    <React.Suspense fallback={<div>Loading MFE A...</div>}>
      <RemoteMfeA />
    </React.Suspense>
  );
};

export default MfeARoute;
