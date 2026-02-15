import React from "react";
import { Outlet } from "react-router-dom";

export const APIsPage = () => {
  return (
    <main className="content">
      <h1 className="content-title">Built-in React APIs</h1>
      <p className="content-text">
        In addition to <span>Hooks</span> and <span>Components</span>, the{" "}
        <span>react</span> package exports a few other APIs that are useful for
        defining components. This page lists all the remaining modern React
        APIs.
      </p>
      <Outlet />
    </main>
  );
};
