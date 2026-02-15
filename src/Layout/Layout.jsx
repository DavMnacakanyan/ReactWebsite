import { Outlet } from "react-router-dom";
import { NavMenu } from "../Components/NavigationMenu/NavigationMenu";
export function Layout() {
  return (
    <div>
      <NavMenu />
      <Outlet />
    </div>
  );
}
