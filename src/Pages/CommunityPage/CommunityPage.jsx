import React, { useState } from "react";
import "../../Pages/GlobalPages.css";
import "../../App/App.css";

export const CommunityPages = () => {
  const [openMenu, setOpenMenu] = useState(null);

  const menuItems = [
    {
      title: "Community",
      subItems: [
        " React Conferences",
        "React Meetups",
        "React Videos",
        "Meet the Team",
        "Docs Contributors",
        "Translations",
        "Acknowledgements",
        "Versioning Policy",
      ],
    },
  ];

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
                      {sub}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </aside>

        <main className="content">
          <h1 className="content-title">React Community</h1>
          <p className="content-text">
            React has a community of millions of developers. On this page weve
            listed some React-related communities that you can be a part of; see
            the other pages in this section for additional online and in-person
            learning materials.
          </p>
        </main>
      </div>
    </div>
  );
};
