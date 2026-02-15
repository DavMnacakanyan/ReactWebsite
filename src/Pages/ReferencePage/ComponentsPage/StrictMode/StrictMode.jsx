import React from "react";

export const StrictMode = () => {
  return (
    <main className="content">
      <h1 className="content-title">{"<StrictMode>"}</h1>
      <p className="content-text">
        <span>{"<StrictMode>"}</span>, lets you find common bugs in your
        components early during development.
      </p>
    </main>
  );
};
