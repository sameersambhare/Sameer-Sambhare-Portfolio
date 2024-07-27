import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";
import GSAP3 from "../extras/GSAP3";
const Landing = () => {
  useGSAP(() => {
    gsap.timeline().fromTo('.heading h1', {
      translateY: 200,
      opacity: 0,
    }, {
      translateY: 0,
      opacity: 1,
      delay: 0.3,
      ease: "power1.out",
      duration: 0.5,
    }).fromTo('.subheading h3', {
      translateY: 200,
      opacity: 0,
    }, {
      translateY: '0',
      opacity: 1,
      ease: "power1.out",
      duration: 0.5,
    })
  }, [])
  return (
    <div className="landing w-full h-screen bg-white relative text-black flex justify-center flex-col px-[3vw]">
      <div className="heading overflow-hidden">
        <h1 className="headName font-['Inter'] text-[10vw] tracking-tighter leading-none">
          Sameer Sambhare
        </h1>
      </div>
      <div className="subheading overflow-hidden">
        <h3 className="text-[3vw]">
          Junior <span className="text-red-600">Web Developer</span> at PCCOE ACM Student Club.
        </h3>
      </div>
      <div className="w-full">
        <button className="border-black border-[0.01vw] mt-[2vw] w-[11.2vw] rounded-full flex items-center gap-[1vw] py-[1vw] px-[2vw]">
          <li className="list-none">Scroll Down</li>
          <div className="w-[0.5vw] h-[0.5vw] bg-black rounded-full"></div>
        </button>
      </div>
      <div className="absolute bottom-[8vw] left-[3vw]">
        <h2 className="text-[1.3vw] text-[#878789]">Know More About Me</h2>
      </div>
    </div>
  );
};

export default Landing;
