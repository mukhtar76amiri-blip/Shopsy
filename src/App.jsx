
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
import { motion, AnimatePresence } from "framer-motion";

function App() {
  const [popup, setPopup] = useState(false);
  useEffect(() => {
    if (popup) {
      const timer = setTimeout(() => {
        setPopup(false);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [popup]);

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

    setPopup(true);
  }
  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="dark:bg-gray-950 bg-gray-100">
        <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
        <SecondNavbar />
        <AnimatePresence>
          {popup && (
            <motion.div
              initial={{ opacity: 0, y: -30, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -30, scale: 0.8 }}
              className="fixed top-25 right-5 z-50 bg-white dark:bg-gray-800 shadow-xl rounded-xl p-5 flex items-center gap-3"
            >
              <div className="bg-green-100 text-green-600 rounded-full p-3">
                ✓
              </div>

              <div>
                <h2 className="font-bold text-gray-800 dark:text-white">
                  Successfully Added!
                </h2>

                <p className="text-sm text-gray-500 dark:text-gray-300">
                  Product added to your cart.
                </p>
              </div>

              <button
                onClick={() => setPopup(false)}
                className="text-gray-500 ml-3"
              >
                ✕
              </button>
            </motion.div>
          )}
        </AnimatePresence>
        <Routes>
          <Route path="/" element={
            <>
              <Hero />
              <TopSelling />
              <TopRated/>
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
          <Route path="/detailOffSearched/:id" element={<DetailsOffSearched handleCart={handleCart} />} />
        </Routes>
      </div>
    </div>
  )
}
export default App;