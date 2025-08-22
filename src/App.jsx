import Navigation from "./components/Navigation/Navigation";
import Products from "./components/Products/Products";
import Recommended from "./components/Recommended/Recommended";
import Sidebar from "./components/Sidebar/Sidebar";

const App = () => {
  return (
    <div>
      <Navigation />
      <Sidebar />
      <Recommended />
      <Products />
    </div>
  );
};
export default App;
