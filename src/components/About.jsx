import React, { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import '../assets/fonts.css';
const About = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    gsap.timeline({
      scrollTrigger: {
        trigger: ".two",
        start: "20% center",
        end: "100% center",
        scrub: 1,
      }
    }).to(".textArea-Hover h1", {
      width: "100%",
      duration: 1,
    }).to(".textArea-Hover h2", {
      width: "100%",
      duration: 1,
      delay: -0.7,
    })
      .to(".textArea-Hover h3", {
        width: "100%",
        duration: 1,
        delay: -0.7,
      })
      .to(".textArea-Hover h4", {
        width: "100%",
        duration: 1,
        delay: -0.7,
      })
  }, [])
  return (
    <div className="w-full min-h-screen bg-white text-black"
    >
      <div className="two w-full h-screen flex items-center relative overflow-x-hidden">
        <div className="textArea absolute capitalize  opacity-35 left-[3%] w-full" style={{fontFamily:"Inter"}}>
          <h1 className="text-[3.6vw]  tracking-tighter">Passionate full-stack developer and computer engineer</h1>
          <h2 className="text-[3.6vw]  tracking-tighter"> with expertise in cutting-edge technologies,dedicated</h2>
          <h3 className="text-[3.6vw]  tracking-tighter"> to innovation and continuous growth through impactful</h3>
          <h4 className="text-[3.6vw]  tracking-tighter"> projects and personal development.</h4>
        </div>
        <div className="textArea-Hover absolute capitalize font-['Inter'] opacity-100 left-[3%]">
          <h1 className="text-[3.6vw] w-[0%] text-nowrap overflow-hidden tracking-tighter">Passionate full-stack developer and computer engineer</h1>
          <h2 className="text-[3.6vw] w-[0%] text-nowrap overflow-hidden tracking-tighter"> with expertise in cutting-edge technologies,dedicated</h2>
          <h3 className="text-[3.6vw] w-[0%] text-nowrap overflow-hidden tracking-tighter">to innovation and continuous growth through impactful</h3>
          <h4 className="text-[3.6vw] w-[0%] text-nowrap overflow-hidden tracking-tighter"> projects and personal development.</h4>
        </div>
      </div>
    </div>
  );
};

export default About;
