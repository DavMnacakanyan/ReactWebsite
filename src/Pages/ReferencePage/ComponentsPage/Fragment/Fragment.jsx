export const Fragment = () => {
  return (
    <main className="content">
      <h1 className="content-title">{"<Fragment> (<>...</>)"}</h1>
      <p className="content-text">
        <span>{"<Fragment>"}</span>, often used via <span>{"<>...</>"}</span>{" "}
        syntax, lets you group elements without a wrapper node.
      </p>
    </main>
  );
};
