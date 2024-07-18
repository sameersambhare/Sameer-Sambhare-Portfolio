import React, { useState } from "react";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./components/Landing";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import GSAP1 from "./components/GSAP1";
import GSAP2 from "./components/GSAP2";
import GSAP3 from "./components/GSAP3";
function App() {
  return (
    <BrowserRouter>
      <div className={`app w-full h-screen relative text-white`}>
        <Navbar />
        <Routes>
          <Route path="/" />
        </Routes>
        <Landing />
        {/* <GSAP3/> */}
        {/* <GSAP2/> */}
        {/* <GSAP1/> */}
        <About />
        <Contact />
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
