
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import Navbar from "./Components/Navbar";
import Notified from "./Components/Notified";
import SecondNavbar from "./Components/SecondNavbar";
import Testimonial from "./Components/Testimonial";
import TopRated from "./Components/TopRated";
import TopSelling from "./Components/TopSelling";
import WinterOff from "./Components/WinterOff";
import { useState } from "react";

function App() {
  const [darkMode, setDarkmode] = useState(false);

  function toggleTheme() {
    setDarkmode(!darkMode)
  }

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="dark:bg-gray-800 bg-gray-100">
        <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
        <SecondNavbar />
        <Hero />
        <TopSelling />
        <TopRated />
        <WinterOff />
        <Notified />
        <Testimonial />
        <Footer />
      </div>
    </div>
  )
}
export default App;