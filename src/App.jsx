import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./components/Navigation/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Pillars from "./components/Pillars/Pillars";
import Lifecycle from "./components/Lifecycle/Lifecycle";
import Testimonial from "./components/Testimonial/Testimonial";
import FAQ from "./components/FAQ/FAQ";
import Footer from "./components/Footer/Footer";

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // Values from 0 to 3000, with step 50ms
      once: true, // Whether animation should happen only once - while scrolling down
      easing: "ease-out-quad", // Default easing for AOS animations
    });
  }, []);
  return (
    <>
      <div className="w-full overflow-x-hidden">
        <Navbar />
        <Hero />
        <About />
        <Pillars />
        <Lifecycle />
        <Testimonial />
        <FAQ />
        <Footer />
      </div>
    </>
  );
}

export default App;
