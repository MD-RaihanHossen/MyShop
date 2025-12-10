import { Outlet } from "react-router";
import Navbar from "./components/navbar/Navbar";



const App = () => {
  return (
    <div>
      <Navbar/>
      <section className="container mx-auto px-4">
      <Outlet/>
      </section>
      
    </div>
  );
};

export default App;