import image from "./NavigationImages/logo_light.svg";
import "../../App/App.css";
import "./Navigation.css";
import { NavLink, useNavigate } from "react-router-dom";

export function NavMenu() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="container">
      <nav>
        <div className="navDiv">
          <NavLink to="/">
            <img src={image} className="logotip" alt="logo" />
          </NavLink>

          <a className="versionA">v19.2</a>

          <div className="searchBtn">
            <div className="searchBtnFirst">
              🔍 <p>Search</p>
            </div>
            <div className="searchDivSecond">
              <span>Ctrl</span>
              <span>K</span>
            </div>
          </div>
        </div>

        <div className="navDivSecond">
          <NavLink to="/learn">Learn</NavLink>
          <NavLink to="/reference">Reference</NavLink>
          <NavLink to="/community">Community</NavLink>
          <NavLink to="/blog">Blog</NavLink>

          {!user && (
            <>
              <NavLink to="/register">Register</NavLink>
            
            </>
          )}

          {user && (
            <div className="profileMenu">
              <NavLink to="/profile" className="profileIcon">
                👤
              </NavLink>
            </div>
          )}
        </div>
      </nav>
    </div>
  );
}
