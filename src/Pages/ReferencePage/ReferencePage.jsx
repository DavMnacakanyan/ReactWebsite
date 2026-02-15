import React, { useState, useEffect } from "react";
import "../../Pages/GlobalPages.css";
import "../../App/App.css";
import { Outlet, NavLink, useLocation } from "react-router-dom";

export const ReferencePage = () => {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState(null);

  const menuItems = [
    {
      title: "Overview",
      subItems: [{ path: "overview" }],
    },
    {
      title: "Hooks",
      subItems: [
        { label: "Overview", path: "hooks" },

        { label: "useActionState", path: "hooks/use-action-state" },
        { label: "useCallback", path: "hooks/use-callback" },
        { label: "useContext", path: "hooks/use-context" },
        { label: "useDebugValue", path: "hooks/use-debug-value" },
        { label: "useDeferredValue", path: "hooks/use-deferred-value" },
        { label: "useEffect", path: "hooks/use-effect" },
        { label: "useEffectEvent", path: "hooks/use-effect-event" },
        { label: "useId", path: "hooks/use-id" },
        { label: "useImperativeHandle", path: "hooks/use-imperative-handle" },
        { label: "useInsertionEffect", path: "hooks/use-insertion-effect" },
        { label: "useLayoutEffect", path: "hooks/use-layout-effect" },
        { label: "useMemo", path: "hooks/use-memo" },
        { label: "useOptimistic", path: "hooks/use-optimistic" },
        { label: "useReducer", path: "hooks/use-reducer" },
        { label: "useRef", path: "hooks/use-ref" },
        { label: "useState", path: "hooks/use-state" },
        {
          label: "useSyncExternalStore",
          path: "hooks/use-sync-external-store",
        },
        { label: "useTransition", path: "hooks/use-transition" },
      ],
    },
    {
      title: "Components",
      subItems: [
        { label: "Overview", path: "components" },
        { label: "Fragment", path: "components/fragment" },
        { label: "Profiler", path: "components/profiler" },
        { label: "StrictMode", path: "components/strict-mode" },
        { label: "Suspense", path: "components/suspense" },
        { label: "Activity", path: "components/activity" },
        { label: "ViewTransition", path: "components/view-transition" },
      ],
    },
    {
      title: "APIs",
      subItems: [
        { label: "Overview", path: "APIs" },

        { label: "act", path: "apis/act" },
        { label: "addTransitionType", path: "apis/add-transition-type" },
        { label: "cache", path: "apis/cache" },
        { label: "cacheSignal", path: "apis/cache-signal" },
        { label: "captureOwnerStack", path: "apis/capture-owner-stack" },
        { label: "createContext", path: "apis/create-context" },
        { label: "lazy", path: "apis/lazy" },
        { label: "memo", path: "apis/memo" },
        { label: "startTransition", path: "apis/start-transition" },
        { label: "use", path: "apis/use" },
        {
          label: "experimental_taintObjectReference",
          path: "apis/experimental-taint-object-reference",
        },
        {
          label: "experimental_taintUniqueValue",
          path: "apis/experimental-taint-unique-value",
        },
      ],
    },
  ];

  useEffect(() => {
    const index = menuItems.findIndex((item) =>
      item.subItems.some((sub) => location.pathname.includes(sub.path))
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
          <h2 className="sidebar-title">react@19.2</h2>

          <ul className="sidebar-menu">
            {menuItems.map((item, i) => (
              <li key={item.title}>
                <div
                  className={`menu-section ${openMenu === i ? "open" : ""}`}
                  onClick={() => toggleMenu(i)}
                >
                  {item.title}
                </div>

                <ul className={`sub-list ${openMenu === i ? "visible" : ""}`}>
                  {item.subItems.map((sub) => (
                    <li key={sub.path} className="sub-list-item">
                      <NavLink
                        to={sub.path}
                        className={({ isActive }) =>
                          isActive ? "active-link" : ""
                        }
                      >
                        {sub.label}
                      </NavLink>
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
