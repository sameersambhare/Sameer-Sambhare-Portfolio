import React from "react";
import Banner from "../assets/banner2.png";
import gsap from "gsap";
const GSAP1 = () => {
  document.body.addEventListener("mousemove", function (e) {
    console.log(e);
    gsap.to('.cursor',{
      x:e.x,
      y:e.y,
    })
  });
  return (
    <div className="body w-full h-screen bg-zinc-600 overflow-hidden  relative justify-center items-center flex">
      <div className="cursor bg-white w-[8vw] h-[8vw] rounded-full fixed top-[60px] left-0 z-[9]"></div>
      <div className="container w-1/2 relative overflow-hidden">
        <div className="overlay absolute z-[10]"></div>
        <img src={Banner} alt="" className="w-full object-cover" />
      </div>
    </div>
  );
};

export default GSAP1;
