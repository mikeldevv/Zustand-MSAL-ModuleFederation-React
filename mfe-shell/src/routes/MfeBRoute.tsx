import React from "react";

const RemoteMfeB = React.lazy(() => import("mfeB/MfeBApp"));

const MfeBRoute: React.FC = () => {
  return (
    <React.Suspense fallback={<div>Loading MFE B...</div>}>
      <RemoteMfeB />
    </React.Suspense>
  );
};

export default MfeBRoute;
