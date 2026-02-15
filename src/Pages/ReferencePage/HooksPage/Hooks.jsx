import { Outlet } from "react-router-dom";

export function Hooks() {
  return (
    <main className="content">
      <h1 className="content-title">Built-in React Hooks</h1>
      <p className="content-text">
        Hooks let you use different React features from your components. You can
        either use the built-in Hooks or combine them to build your own. This
        page lists all built-in Hooks in React.
      </p>
      <Outlet />
    </main>
  );
}
