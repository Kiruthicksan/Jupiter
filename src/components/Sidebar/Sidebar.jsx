import { AiOutlineShoppingCart } from "react-icons/ai";
import "../Sidebar/Sidebar.css";
import Category from "./Category/Category";
import Price from "./Price/Price";
import Colors from "./Colors/Colors";

const Sidebar = () => {
  return (
    <section className="sidebar">
      <Category />
      <Price />
      <Colors />
    </section>
  );
};
export default Sidebar;
