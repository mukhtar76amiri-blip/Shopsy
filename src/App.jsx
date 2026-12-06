
import Hero from "./Components/Hero";
import Navbar from "./Components/Navbar";
import Notified from "./Components/Notified";
import SecondNavbar from "./Components/SecondNavbar";
import Testimonial from "./Components/Testimonial";
import TopRated from "./Components/TopRated";
import TopSelling from "./Components/TopSelling";
import WinterOff from "./Components/WinterOff";

function App() {
  return (
    <div>
      <Navbar />
      <SecondNavbar/>
      <Hero/>
      <TopSelling/>
      <TopRated/>
      <WinterOff/>
      <Notified/>
      <Testimonial/>
    </div>
  )
}
export default App;