import { Outlet } from "react-router-dom";
export const QuickStart = () => {
  return (
    <main className="content">
      <h1 className="content-title">Quick Start</h1>
      <p className="content-text">
        Welcome to the React documentation! This page will give you an
        introduction to 80% of the React concepts that you will use on a daily
        basis.
      </p>
      <Outlet />
    </main>
  );
};
