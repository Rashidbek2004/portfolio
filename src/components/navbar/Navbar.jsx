import { NavLink } from "react-router-dom";
import "./Navbar.css";
const Navbar = () => {
  return (
    <div className="navbar">
      <div className="container">
        <div className="nav-flex">
          <div className="nav-logo-img">
            <img src="/imgs/portfolioLogo.png" alt="" />
          </div>
          <ul>
            <li>
              <NavLink to={"/"}>Bosh sahifa</NavLink>
            </li>
            <li>
              <NavLink to={"/about"}>Men haqimda</NavLink>
            </li>
            <li>
              <NavLink to={"/contact"}>Aloqa</NavLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
