import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LocomotiveScroll from "locomotive-scroll";
import Home from "./components/Home";
import Contact from "./components/Contact";
import Projects2 from "./components/Projects2";

function App() {
  useEffect(() => {
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    const locomotiveScroll = new LocomotiveScroll({
      smooth: isDesktop,
      lerp: 0.08,
      tablet: { smooth: false },
      smartphone: { smooth: false },
    });

    return () => {
      locomotiveScroll.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="app relative min-h-screen w-full bg-black text-white">
        <Navbar />
        <div className="h-[3.35rem] md:h-[60px]"></div>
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
