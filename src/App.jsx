
import { Route, Routes } from "react-router-dom";
import Electronics from "./pages/Electronics";
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import KidsWear from "./pages/kidsWear";
import MenWear from "./pages/MenWear";
import Navbar from "./Components/Navbar";
import SecondNavbar from "./Components/SecondNavbar";
import Testimonial from "./Components/Testimonial";
import TopRated from "./Components/TopRated";
import TopSelling from "./Components/TopSelling";
import WinterOff from "./Components/WinterOff";
import { useState, useEffect } from "react";
import CartPage from "./pages/CartPage";
import DetailsOffSearched from "./pages/DetailsOffSearched.jsx";

function App() {
  const [darkMode, setDarkmode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark";
  });
  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  function toggleTheme() {
    setDarkmode(!darkMode)
  }

  const [cart, setCart] = useState([]);
  function handleCart(product) {
    setCart(prev => {
      const existingProduct = prev.find(
        item => item.id === product.id
      );

      if (existingProduct) {
        return prev.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });
  }
  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="dark:bg-gray-950 bg-gray-100">
        <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
        <SecondNavbar />
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <TopSelling />
              <WinterOff />
              <Testimonial />
              <Footer />
            </>
          } />

          <Route path="/topRated" element={<TopRated />} />
          <Route path="/kidsWear" element={<KidsWear handleCart={handleCart} />} />
          <Route path="/menWear" element={<MenWear handleCart={handleCart} />} />
          <Route path="/electronics" element={<Electronics handleCart={handleCart} />} />
          <Route path="/cartPage" element={<CartPage cart={cart} setCart={setCart} />} />
          <Route path="/detailOffSearched/:id" element={<DetailsOffSearched />} />
        </Routes>
      </div>
    </div>
  )
}
export default App;