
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
import { useState } from "react";
import CartPage from "./pages/CartPage";

function App() {
  const [darkMode, setDarkmode] = useState(false);

  function toggleTheme() {
    setDarkmode(!darkMode)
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
          <Route path="/kidsWear" element={<KidsWear />} />
          <Route path="/menWear" element={<MenWear />} />
          <Route path="/electronics" element={<Electronics />} />
          <Route path="/cartPage" element={<CartPage />} />
        </Routes>
      </div>
    </div>
  )
}
export default App;