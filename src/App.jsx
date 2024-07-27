import React, { useState } from "react";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LocomotiveScroll from "locomotive-scroll";
import Home from "./components/Home";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Projects2 from "./components/Projects2";
function App() {
  const locomotiveScroll = new LocomotiveScroll();
  return (
    <BrowserRouter>
      <div className="app w-full min-h-screen relative">
        <Navbar />
        <div className="mt-[60px]"></div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects2 />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

    </BrowserRouter>
  );
}

export default App;
