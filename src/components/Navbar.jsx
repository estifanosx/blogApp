import { NavLink, Link } from "react-router";
import Home from "../pages/Home";
import About from "../pages/About";
import CreatePost from "../pages/CreatePost";
const Navbar = () => {
  return (
    <>
      <nav>
        <Link to="/">BlogSpace</Link>

        <div>
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : "inactive")}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active" : "inactive")}
          >
            About
          </NavLink>
          <NavLink
            to="/new"
            className={({ isActive }) => (isActive ? "active" : "inactive")}
          >
            Create Post{" "}
          </NavLink>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
