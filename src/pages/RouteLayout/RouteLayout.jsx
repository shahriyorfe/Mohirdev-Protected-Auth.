import { Link, Outlet } from "react-router-dom";
import  "./RouteLayout.css"
const RouteLayout = () => {
  return (
    <div>
      <nav className="nav-list">
        <Link className="nav-list__item" to="/">Home</Link>
        <Link className="nav-list__item" to="/profile">Profile</Link>
        <Link className="nav-list__item" to="/about">About</Link>
        <Link className="nav-list__item" to="/contact">Contact</Link>
      </nav>
      <Outlet />
    </div>
  );
};

export default RouteLayout;
