import React, { useState } from "react";
import "../../Pages/GlobalPages.css";
import "../../App/App.css";
import { Outlet, NavLink, useLocation } from "react-router-dom";
import { useEffect } from "react";

export const LearnPage = () => {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);

  const menuItems = [
    {
      title: "Quick Start",
      subItems: [
        { label: "Overview", path: "quick-start" },
        { label: "Tutorial: Tic-Tac-Toe", path: "quick-start/tic-tac-toe" },
        { label: "Thinking in React", path: "quick-start/thinking-in-react" },
      ],
    },
    {
      title: "Installation",
      subItems: [
        { label: "Overview", path: "installation" },
        {
          label: "Creating a React App",
          path: "installation/creating-a-react-app",
        },
        {
          label: "Build a React App from Scratch",
          path: "installation/build-a-react-app-from-scratch",
        },
        {
          label: "Add React to an Existing Project",
          path: "installation/add-React-to-an-existing-project",
        },
      ],
    },
    {
      title: "Setup",
      subItems: [
        { label: "Overview", path: "setup" },

        { label: "Editor Setup", path: "setup/editor-setup" },
        { label: "Using TypeScript", path: "setup/using-typescript" },
        {
          label: "React Developer Tools",
          path: "setup/react-developer-tools",
        },
      ],
    },
    {
      title: "React Compiler",
      subItems: [
        { label: "Overview", path: "react-complier" },

        { label: "Introduction", path: "react-complier/introduction" },
        { label: "Installation", path: "react-complier/installation" },
        {
          label: "Incremental Adoption",
          path: "react-complier/incremental-adoption",
        },
        {
          label: "Debugging and Troubleshooting",
          path: "react-complier/debugging-and-troubleshooting",
        },
      ],
    },
  ];

  useEffect(() => {
    const index = menuItems.findIndex(item =>
      item.subItems.some(sub =>
        location.pathname.includes(sub.path)
      )
    );
  
    if (index !== -1) {
      setOpenMenu(index);
    }
  }, [location.pathname]);

  const toggleMenu = (index) => {
    setOpenMenu(openMenu === index ? null : index);
  };

  return (
    <div className="container">
      <div className="learn-page">
        <aside className="sidebar">
          <h2 className="sidebar-title">Get Started</h2>
          <ul className="sidebar-menu">
            {menuItems.map((item, i) => (
              <li key={i}>
                <div
                  className={`menu-section ${openMenu === i ? "open" : ""}`}
                  onClick={() => toggleMenu(i)}
                >
                  {item.title}
                </div>
                <ul className={`sub-list ${openMenu === i ? "visible" : ""}`}>
                  {item.subItems.map((sub, j) => (
                    <li key={j} className="sub-list-item">
                      <NavLink to={sub.path}>{sub.label}</NavLink>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </aside>

        <Outlet />
      </div>
    </div>
  );
};
