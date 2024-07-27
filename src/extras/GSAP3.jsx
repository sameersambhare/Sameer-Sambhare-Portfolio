import gsap from "gsap";
import React from "react";

const GSAP3 = () => {
  let path = `M 200 100 Q 1000 100 1224 100`;
  function animate(e) {
    path = `M 200 100 Q ${e.clientX} ${e.clientY} 1224 100`;
    gsap.to("svg path", {
      attr: { d: path },
      ease: "power1.out",
      duration: 0.5,
    });
  }
  function animateLeave() {
    let path = `M 200 100 Q 1000 100 1224 100`;
    gsap.to("svg path", {
      attr: { d: path },
      ease: "elastic.out",
    });
  }
  return (
    <div
      className="string w-full h-[200px] relative"
      onMouseMove={(e) => {
        animate(e);
      }}
      onMouseLeave={() => {
        animateLeave();
      }}
    >
      <svg
        style={{ position: "absolute", top: "0", left: "0",zIndex:"4" }}
        width="full"
        height="200px"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 200 100 Q 1000 100 1224 100"
          stroke="black"
          fill="transparent"
        />
      </svg>
    </div>
  );
};

export default GSAP3;
