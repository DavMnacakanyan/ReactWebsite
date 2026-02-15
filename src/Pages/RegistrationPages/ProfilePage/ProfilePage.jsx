import { useNavigate } from "react-router-dom";
import logo from "./ProfilePageImages/logo_light.svg";
import "../../GlobalPages.css";
import "./ProfilePage.css";

export function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (!user) {
    return <h2 className="profile-empty">You are not logged in</h2>;
  }

  return (
    <div className="profile-wrapper">
      <div className="nameimg">
        <img className="headerLogo profileImage" src={logo} alt="" />
      </div>
      <div className="profile-card">
        <div className="avatar">{user.firstName[0].toUpperCase()}</div>

        <h2 className="profile-title">{user.firstName.toUpperCase()}</h2>

        <div className="profile-info">
          <span>First Name</span>
          <p>{user.firstName}</p>
          <span>Last Name</span>
          <p>{user.lastName}</p>
          <span>Age</span>
          <p>{user.age}</p>
          <span>Email</span>
          <p>{user.email}</p>
        </div>

        <button className="profile-logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}
