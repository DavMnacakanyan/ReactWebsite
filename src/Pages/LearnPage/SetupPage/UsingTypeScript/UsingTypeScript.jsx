import React from "react";

export function UsingTypeScript() {
  return (
    <main className="content">
      <h1 className="content-title">Using TypeScript</h1>
      <p className="content-text">
        TypeScript is a popular way to add type definitions to JavaScript
        codebases. Out of the box, TypeScript <span>supports JSX</span> and you
        can get full React Web support by adding <span>@types/react</span> and{" "}
        <span>@types/react-dom</span> to your project.
      </p>
    </main>
  );
}
