import { Outlet } from "react-router-dom";

export function Overview() {
  return (
    <main className="content">
      <h1 className="content-title">React Reference Overview</h1>
      <p className="content-text">
        This section provides detailed reference documentation for working with
        React. For an introduction to React, please visit the Learn section.
      </p>
      <p>
        The React reference documentation is broken down into functional
        subsections:
      </p>
      <Outlet />
    </main>
  );
}
