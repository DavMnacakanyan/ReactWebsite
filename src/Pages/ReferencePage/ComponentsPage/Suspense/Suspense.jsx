import React from "react";

export const Suspense = () => {
  return (
    <main className="content">
      <h1 className="content-title">{"<Suspense>"}</h1>
      <p className="content-text">
        <span>{"<Suspense>"}</span>, lets you display a fallback until its
        children have finished loading.
      </p>
    </main>
  );
};
