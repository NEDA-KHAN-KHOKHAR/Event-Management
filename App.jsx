import { useEffect } from "react";
import AOS from "aos";

import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import About from "./components/About";
import Counter from "./components/Counter";
import Highlights from "./components/Highlights";
import AgendaAndNews from "./components/AgendaAndNews";
import Speakers from "./components/Speakers";
import Sponsors from "./components/Sponsors";
import Venue from "./components/Venue";
import RegistrationForm from "./components/RegistrationForm";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: "ease-out-quad",
      once: false, // re-animate every time user scrolls up/down
      mirror: true, // animate elements as you scroll back up
      offset: 80,
    });
  }, []);

  return (
    <>
      <Preloader />
      <Navbar />
      <Hero />
      <Ticker />
      <About />
      <Highlights />
      <AgendaAndNews />
      <Counter />
      <Speakers />
      <Sponsors />
      <Venue />
      <RegistrationForm />
      <Footer />
      <BackToTop />
    </>
  );
}
