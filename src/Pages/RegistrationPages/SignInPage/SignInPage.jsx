import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./SignInPage.css";
import "../../GlobalPages.css";

export function Login() {
  const [form, setForm] = useState({
    firstName: "",
    password: "",
  });

  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const ItsLogin = (e) => {
    e.preventDefault();

    const registeredUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (!registeredUser) {
      setError("User not found. Please register first.");
      return;
    }

    if (
      registeredUser.firstName === form.firstName &&
      registeredUser.password === form.password
    ) {
      localStorage.setItem("user", JSON.stringify(registeredUser));
      setError("");
      navigate("/profile");
    } else {
      setError("Incorrect email or password");
    }
  };

  return (
    <div className="card">
      <h2>Sign In</h2>

      <form onSubmit={ItsLogin}>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={form.firstName}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button>Sign In</button>
        <NavLink className="RegButtons" to="/registration">
          Registration
        </NavLink>
      </form>

      {error && <p className="error">{error}</p>}
    </div>
  );
}
