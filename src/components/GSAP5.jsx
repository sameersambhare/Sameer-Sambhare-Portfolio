import React, { useEffect } from "react";
import Img1 from "../assets/img1.jpg";
import Img2 from "../assets/img2.jpg";
import Img3 from "../assets/img3.jpg";
import Img4 from "../assets/img4.jpg";
import gsap from "gsap";
const GSAP5 = () => {
  const imageMenu = [Img1, Img2, Img3, Img4];
  useEffect(() => {
    let timeline = gsap.timeline();
    timeline.to("#img1", {
      y: -820,
      ease: "power3.inOut",
      duration: 3,
    });
    timeline.to("#img2", {
      y: -820,
      ease: "power3.inOut",
      duration: 3,
    });
    timeline.to("#img3", {
      y: -820,
      ease: "power3.inOut",
      duration: 3,
    });
    timeline.to("#img4", {
      y: 0,
      ease: "power3.inOut",
    });
    timeline.to("#img3", {
        y: 0,
        ease: "power3.out",
        duration: 3,
      });
      timeline.to("#img2", {
        y: 0,
        ease: "power3.out",
        duration: 3,
      });
      timeline.to("#img1", {
        y: 0,
        ease: "power3.out",
        duration: 3,
      });
    timeline.repeat(-1);
  }, []);
  return (
    <div className="w-full h-screen bg-zinc-950 items-center flex justify-center">
      <div className="image-container w-[70vw] h-[40vw] bg-red-300 overflow-hidden relative rounded-2xl">
        <img
          id="img1"
          src={Img1}
          alt=""
          className="w-full object-cover absolute top-0 left-0 z-[8]"
        />
        <img
          id="img2"
          src={Img2}
          alt=""
          className="w-full object-cover absolute top-0 left-0 z-[7]"
        />
        <img
          id="img3"
          src={Img3}
          alt=""
          className="w-full object-cover absolute top-0 left-0 z-[6]"
        />
        <img
          id="img4"
          src={Img4}
          alt=""
          className="w-full object-cover absolute top-0 left-0 z-[5]"
        />
      </div>
    </div>
  );
};

export default GSAP5;
