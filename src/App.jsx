import React, { useState } from "react";
import Navbar from "./components/Navbar";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./components/Landing";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from './components/Footer'
function App() {
  return (
    <BrowserRouter>
      <div className={`app w-full h-screen relative text-white`}>
        <Navbar />
        <Routes>
          <Route path="/" />
        </Routes>
        <Landing />
        <About />
        <Contact />
        <Footer/>
      </div>
    </BrowserRouter>
  );
}

export default App;
