import React from "react";
import { Outlet } from "react-router-dom";

export const ComponentsPage = () => {
  return (
    <main className="content">
      <h1 className="content-title">Built-in React Components</h1>
      <p className="content-text">
        React exposes a few built-in components that you can use in your JSX.
      </p>
      <Outlet />
    </main>
  );
};
