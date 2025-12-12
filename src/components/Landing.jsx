import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";
import '../assets/fonts.css';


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
    }).from('.info h2', {
      x: -200,
      opacity: 0,
      duration: 0.5,
      stagger: 0.21,
      ease: "power2.out"
    })
  }, [])
  const animateScroll = () => {
    gsap.to('.scrollBtn li', {
      y: "-100%",
      duration: 0.2,
      ease: "power1.out"
    })
  }
  const unAnimateScroll = () => {
    gsap.to('.scrollBtn li', {
      y: "0%",
      duration: 0.2,
      ease: "power1.out"
    })
  }
  return (
    <div className="landing w-full h-screen relative text-white flex justify-center flex-col px-[3vw]" style={{
      background: "rgb(9,9,11)",
      background: "linear-gradient(90deg, rgba(9,9,11,1) 25%, rgba(36,36,36,1) 100%)"
    }}>
      <div className="heading overflow-hidden">
        <h1 className="headName font-extralight text-[10vw] tracking-normal leading-none uppercase" style={{fontFamily: "Monument_Extended"}}>
          Sameer Sambhare
        </h1>
      </div>
      <div className="subheading overflow-hidden">
        <h3 className="text-[3vw]">
          Junior Web Developer at PCCOE ACM Student Club.
        </h3>
      </div>
      <div className="w-full">
        <button className="scrollBtn border-white border-[0.01vw] mt-[2vw] w-[11.2vw] rounded-full flex items-center gap-[1vw] py-[1vw]  px-[2vw]" onMouseEnter={() => { animateScroll() }} onMouseLeave={() => { unAnimateScroll() }}>
          <div className="flex flex-col overflow-hidden h-[1.5vw] w-full">
            <li className="list-none">Scroll Down</li>
            <li className="list-none">Learn More</li>
          </div>
          <div className="w-[0.5vw] h-[0.5vw] bg-white rounded-full"></div>
        </button>
      </div>
      <div className="info w-full relative flex gap-[4vw] items-center mt-[3vw] uppercase text-[1.2vw] text-[#878789]">
        <h2>Designer</h2>
        <h2>Frontend-Backend Developer</h2>
        <h2>MERN Developer</h2>
      </div>
    </div>
  );
};

export default Landing;
