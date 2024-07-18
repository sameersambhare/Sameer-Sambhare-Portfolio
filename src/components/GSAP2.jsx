import React, { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const GSAP2 = () => {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.to("#textA", {
      x: "-85%", // Use 'x' instead of 'transform: translateX(-85%)'
      scrollTrigger: {
        trigger: "#container",
        start: "top top",
        end: "100% top",
        pin: true,
        scrub: 1,
        markers: true,
      },
    });

    // Clean up GSAP animations and ScrollTriggers on unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        trigger.kill(); // Kills all ScrollTriggers
      });
    };
  }, []); // Empty dependency array ensures this effect runs only once

  return (
    <div
      id="container"
      className="w-full h-screen bg-blue-400 overflow-x-hidden"
    >
      <h1 id="textA" className="text-[30vw] text-black">
        SAMSTUDIOS
      </h1>
    </div>
  );
};

export default GSAP2;
