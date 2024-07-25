import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { RiMenu3Fill } from "react-icons/ri";

const GSAP4 = () => {
  const tl = useRef(gsap.timeline({ paused: true }));

  useEffect(() => {
    tl.current
      .to(".menu", {
        right: "0", // Slide in from the right
        duration: 0.2,
        opacity: 1, // Ensure menu is fully visible after animation
      })
      .from(".menu li", {
        x: 200, // Initial position off-screen
        duration: 0.3,
        stagger: 0.2,
        opacity: 1,
      });
  }, []);

  const openMenu = () => {
    if (!tl.current.isActive()) {
      tl.current.play();
    }
  };

  const closeMenu = () => {
    if (!tl.current.isActive()) {
      tl.current.reverse();
    }
  };

  return (
    <div className="w-full h-screen bg-green-800 relative overflow-x-hidden">
      <div className="w-full justify-between items-center flex py-[1vw] px-[5vw]">
        <h1 className="text-black font-bold text-[1.7vw]">SAMSTUDIO</h1>
        <RiMenu3Fill
          className="text-black text-[1.7vw] cursor-pointer"
          onClick={openMenu}
        />
      </div>
      <div className="menu w-[30vw] h-screen items-center flex justify-center bg-green-950 absolute -right-[30vw] top-0 uppercase list-none text-[2vw] ">
        <ul className="w-full">
          <li onClick={closeMenu} className="cursor-pointer">
            X
          </li>
          <li className="cursor-pointer">RESUME</li>
          <li className="cursor-pointer">WORK</li>
          <li className="cursor-pointer">HOME</li>
          <li className="cursor-pointer">DARK</li>
        </ul>
      </div>
    </div>
  );
};

export default GSAP4;
