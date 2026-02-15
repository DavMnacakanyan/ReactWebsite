import logo from "./HeaderMenuImages/logo_light.svg";
import "./HeaderMenu.css";
import "../../App/App.css";

export function HeaderMenu() {
  return (
    <main>
      <header>
        <div className="logoMenu">
          <img className="headerLogo" src={logo} alt="" />
          <h1>React</h1>
          <h2>The library for web and native user interfaces</h2>
        </div>
        <div className="firstHeaderBtns">
          <a href="#">Learn React</a>
          <a href="#">API Reference</a>
        </div>
      </header>
    </main>
  );
}
