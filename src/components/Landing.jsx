import gsap from "gsap";
import React, { useEffect } from "react";
const Landing = () => {
  useEffect(() => {
    gsap.timeline().fromTo('.heading h1', {
      translateY: 200,
      opacity: 0,
    }, {
      translateY: 0,
      opacity: 1,
      duration: 0.5,
    }).fromTo('.subheading h3', {
      translateY: 200,
      opacity: 0,
    }, {
      translateY: '0',
      opacity: 1,
      duration: 0.5,
    })
  }, [])
  return (
    <div className="landing w-full h-screen bg-[#0D0D11] text-white">
      <div className="heading overflow-hidden">
        <h1 className="headName font-['Neue_Montreal'] text-[8vw] tracking-tighter">
          Sameer Sambhare
        </h1>
      </div>
      <div className="subheading overflow-hidden">
        <h3 className="text-[2.5vw]">
          Junior Web Developer at PCCOE ACM Student Club.
        </h3>
      </div>
      <button className="border-white border-[0.01vw] rounded-full flex items-center gap-[1vw] py-[1vw] px-[2vw]">
        <li className="list-none">Scroll Down</li>
        <div className="w-[0.5vw] h-[0.5vw] bg-white rounded-full"></div>
      </button>
      <div className="">
        <h2 className="text-[1.3vw] text-[#878789]">Know More About Me</h2>
      </div>
    </div>
  );
};

export default Landing;
