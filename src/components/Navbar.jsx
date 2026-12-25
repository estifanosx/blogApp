import { NavLink, Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="navbar">
     
      <Link to="/" className="navbar-logo">
        BlogSpace
      </Link>

  
      <div className="navbar-links">
        <NavLink
          to="/posts"
          end
          className={({ isActive }) =>
            `navbar-link ${isActive ? "active" : "inactive"}`
          }
        >
          Posts
        </NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            `navbar-link ${isActive ? "active" : "inactive"}`
          }
        >
          About
        </NavLink>

        <NavLink
          to="/new"
          className={({ isActive }) =>
            `navbar-link ${isActive ? "active" : "inactive"}`
          }
        >
          Create Post
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
