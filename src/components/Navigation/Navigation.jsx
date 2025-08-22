import "../Navigation/Navigation.css";
import { FiHeart } from "react-icons/fi";
import { AiOutlineShoppingCart, AiOutlineUserAdd } from "react-icons/ai";

const Navigation = () => {
  return (
    <div className="navbar">
      <div className="brand">
        <h1 className="brand-name">Jupiter</h1>
      </div>

      <div className="search-bar">
        <input type="search" placeholder="Search.." className="search-input" />
      </div>

      <div className="profile-icons">
        <a href="#">
          <FiHeart className="nav-icons"/>
        </a>

        <a href="#">
          <AiOutlineShoppingCart className="nav-icons"  />
        </a>

        <a href="#">
          <AiOutlineUserAdd className="nav-icons" />
        </a>
      </div>
    </div>
  );
};
export default Navigation;
