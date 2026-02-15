import { Outlet } from "react-router-dom";

export const SetupPage = () => {
  return (
    <main className="content">
      <h1 className="content-title">Setup</h1>
      <p className="content-text">
        Setup React integrates with tools like editors, TypeScript, browser
        extensions, and compilers. This section will help you get your
        environment set up.
      </p>
      <Outlet />
    </main>
  );
};
