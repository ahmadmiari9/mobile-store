import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Sumsung from "./pages/Sumsung";
import Apple from "./pages/Apple";
import Card from "./components/Card";
import Xiaomi from "./pages/Xiaomi";
import Footer from "./components/Footer";
import { useState } from "react";
import Cart from "./pages/Cart";
function App() {
  const [cart, setCart] = useState([]);
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/Home" element={<Home cart={cart} setCart={setCart} />} />
       <Route path="/Sumsung" element={<Sumsung cart={cart} setCart={setCart} />} />
        <Route path="/Apple" element={<Apple cart={cart} setCart={setCart} />} />
     <Route path="/Xiaomi" element={<Xiaomi cart={cart} setCart={setCart} />} />
         <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
