import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React, { useRef } from "react";
import "../assets/fonts.css";

const Landing = () => {
  const sectionRef = useRef(null);
  const mobileButtonRef = useRef(null);
  const desktopButtonRef = useRef(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(sectionRef);

      gsap
        .timeline()
        .fromTo(
          q(".heading h1, .heading p"),
          {
            translateY: 200,
            opacity: 0,
          },
          {
            translateY: 0,
            opacity: 1,
            delay: 0.3,
            ease: "power1.out",
            duration: 0.5,
            stagger: 0.08,
          }
        )
        .fromTo(
          q(".subheading h3"),
          {
            translateY: 200,
            opacity: 0,
          },
          {
            translateY: "0",
            opacity: 1,
            ease: "power1.out",
            duration: 0.5,
          }
        )
        .from(q(".info h2"), {
          x: -200,
          opacity: 0,
          duration: 0.5,
          stagger: 0.21,
          ease: "power2.out",
        });
    },
    { scope: sectionRef }
  );

  const animateScroll = (buttonRef) => {
    if (!buttonRef.current) return;

    gsap.to(buttonRef.current.querySelectorAll("li"), {
      y: "-100%",
      duration: 0.2,
      ease: "power1.out",
    });
  };

  const unAnimateScroll = (buttonRef) => {
    if (!buttonRef.current) return;

    gsap.to(buttonRef.current.querySelectorAll("li"), {
      y: "0%",
      duration: 0.2,
      ease: "power1.out",
    });
  };

  return (
    <section
      ref={sectionRef}
      className="landing relative w-full text-white"
      style={{ background: "linear-gradient(90deg, rgba(9,9,11,1) 25%, rgba(36,36,36,1) 100%)" }}
    >
      <div className="flex w-full flex-col justify-start overflow-hidden px-4 pb-8 pt-20 md:hidden">
        <div className="heading w-full" style={{ fontFamily: "Monument_Extended" }}>
          <div className="overflow-hidden">
            <p className="w-full text-[12.2vw] leading-[0.9] uppercase tracking-[-0.055em]">Sameer</p>
          </div>
          <div className="overflow-hidden">
            <p className="w-full text-[12.2vw] leading-[0.9] uppercase tracking-[-0.055em]">Sambhare</p>
          </div>
        </div>
        <div className="subheading mt-2 overflow-hidden">
          <h3 className="max-w-[22rem] text-lg leading-snug text-zinc-200">
            Junior Web Developer at PCCOE ACM Student Club.
          </h3>
        </div>
        <div className="w-full pt-5">
          <button
            ref={mobileButtonRef}
            className="scrollBtn flex w-fit items-center gap-3 rounded-full border border-white/60 px-5 py-3 text-[11px] uppercase tracking-[0.22em]"
            onMouseEnter={() => animateScroll(mobileButtonRef)}
            onMouseLeave={() => unAnimateScroll(mobileButtonRef)}
          >
            <div className="flex h-5 w-full flex-col overflow-hidden">
              <li className="list-none">Scroll Down</li>
              <li className="list-none">Learn More</li>
            </div>
            <div className="h-2 w-2 rounded-full bg-white"></div>
          </button>
        </div>
        <div className="info relative mt-7 flex w-full flex-wrap items-center gap-x-5 gap-y-3 text-[11px] uppercase tracking-[0.2em] text-[#878789]">
          <h2>Designer</h2>
          <h2>Frontend-Backend Developer</h2>
          <h2>MERN Developer</h2>
        </div>
      </div>

      <div className="hidden h-screen w-full justify-center flex-col px-[3vw] md:flex">
        <div className="heading overflow-hidden">
          <h1 className="headName font-extralight text-[10vw] tracking-normal leading-none uppercase" style={{ fontFamily: "Monument_Extended" }}>
            Sameer Sambhare
          </h1>
        </div>
        <div className="subheading overflow-hidden">
          <h3 className="text-[3vw]">Junior Web Developer at PCCOE ACM Student Club.</h3>
        </div>
        <div className="w-full">
          <button
            ref={desktopButtonRef}
            className="scrollBtn mt-[2vw] flex w-[11.2vw] items-center gap-[1vw] rounded-full border-white border-[0.01vw] px-[2vw] py-[1vw]"
            onMouseEnter={() => animateScroll(desktopButtonRef)}
            onMouseLeave={() => unAnimateScroll(desktopButtonRef)}
          >
            <div className="flex h-[1.5vw] w-full flex-col overflow-hidden">
              <li className="list-none">Scroll Down</li>
              <li className="list-none">Learn More</li>
            </div>
            <div className="h-[0.5vw] w-[0.5vw] rounded-full bg-white"></div>
          </button>
        </div>
        <div className="info relative mt-[3vw] flex w-full items-center gap-[4vw] text-[1.2vw] uppercase text-[#878789]">
          <h2>Designer</h2>
          <h2>Frontend-Backend Developer</h2>
          <h2>MERN Developer</h2>
        </div>
      </div>
    </section>
  );
};

export default Landing;


