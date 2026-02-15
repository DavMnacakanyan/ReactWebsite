import { Outlet } from "react-router-dom";

import React from "react";

export function ReactComplier() {
  return (
    <main className="content">
      <h1 className="content-title">React complier</h1>
      <h2>Introduction</h2>
      <p className="content-text">
        Learn <span>what React Compiler does</span> and how it automatically
        optimizes your React application by handling memoization for you,
        eliminating the need for manual <span>useMemo</span>,
        <span>useCallback</span>, and <span>React.memo</span>.
      </p>
      <Outlet />
    </main>
  );
}
