import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import "../assets/fonts.css";

const mobileLines = [
  "Passionate full-stack",
  "developer and",
  "computer engineer",
  "with expertise in",
  "cutting-edge technologies,",
  "dedicated to innovation",
  "and continuous growth.",
];

const About = () => {
  const mobileRef = useRef(null);
  const desktopRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const mobileSelector = gsap.utils.selector(mobileRef);
    const desktopSelector = gsap.utils.selector(desktopRef);

    gsap.set(mobileSelector(".about-reveal-line"), { width: "0%" });
    gsap.set(desktopSelector(".desktop-reveal"), { width: "0%" });

    const mobileTrigger = mobileSelector(".two")[0];
    const desktopTrigger = desktopSelector(".two")[0];

    const mobileTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: mobileTrigger,
        start: "20% center",
        end: "100% center",
        scrub: 1,
      },
    });

    mobileTimeline.to(mobileSelector(".about-reveal-line"), {
      width: "100%",
      duration: 1,
      stagger: 0.16,
      ease: "none",
    });

    const desktopTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: desktopTrigger,
        start: "20% center",
        end: "100% center",
        scrub: 1,
      },
    });

    desktopTimeline
      .to(desktopSelector(".desktop-reveal.h1"), { width: "100%", duration: 1 })
      .to(desktopSelector(".desktop-reveal.h2"), { width: "100%", duration: 1, delay: -0.7 })
      .to(desktopSelector(".desktop-reveal.h3"), { width: "100%", duration: 1, delay: -0.7 })
      .to(desktopSelector(".desktop-reveal.h4"), { width: "100%", duration: 1, delay: -0.7 });

    return () => {
      mobileTimeline.kill();
      desktopTimeline.kill();
      ScrollTrigger.getAll().forEach((instance) => {
        if (instance.trigger === mobileTrigger || instance.trigger === desktopTrigger) {
          instance.kill();
        }
      });
    };
  }, []);

  return (
    <section className="w-full bg-white text-black">
      <div ref={mobileRef} className="md:hidden">
        <div className="two relative flex min-h-[88svh] w-full items-center overflow-hidden px-4 py-16">
          <div className="relative w-full font-['Inter'] capitalize">
            <div className="absolute inset-0 opacity-30">
              {mobileLines.map((line) => (
                <div key={line} className="whitespace-nowrap text-[7.2vw] leading-[1.02] tracking-[-0.05em]">{line}</div>
              ))}
            </div>
            <div className="absolute inset-0">
              {mobileLines.map((line) => (
                <div key={line} className="about-reveal-line w-[0%] overflow-hidden whitespace-nowrap text-[7.2vw] leading-[1.02] tracking-[-0.05em]">{line}</div>
              ))}
            </div>
            <div className="invisible">
              {mobileLines.map((line) => (
                <div key={line} className="whitespace-nowrap text-[7.2vw] leading-[1.02] tracking-[-0.05em]">{line}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div ref={desktopRef} className="hidden md:block">
        <div className="two relative flex h-screen w-full items-center overflow-x-hidden">
          <div className="textArea absolute left-[3%] w-full capitalize opacity-35" style={{ fontFamily: "Inter" }}>
            <h1 className="text-[3.6vw] tracking-tighter">Passionate full-stack developer and computer engineer</h1>
            <h2 className="text-[3.6vw] tracking-tighter"> with expertise in cutting-edge technologies,dedicated</h2>
            <h3 className="text-[3.6vw] tracking-tighter"> to innovation and continuous growth through impactful</h3>
            <h4 className="text-[3.6vw] tracking-tighter"> projects and personal development.</h4>
          </div>
          <div className="textArea-Hover absolute left-[3%] capitalize opacity-100" style={{ fontFamily: "Inter" }}>
            <h1 className="desktop-reveal h1 w-[0%] overflow-hidden text-nowrap text-[3.6vw] tracking-tighter">Passionate full-stack developer and computer engineer</h1>
            <h2 className="desktop-reveal h2 w-[0%] overflow-hidden text-nowrap text-[3.6vw] tracking-tighter"> with expertise in cutting-edge technologies,dedicated</h2>
            <h3 className="desktop-reveal h3 w-[0%] overflow-hidden text-nowrap text-[3.6vw] tracking-tighter">to innovation and continuous growth through impactful</h3>
            <h4 className="desktop-reveal h4 w-[0%] overflow-hidden text-nowrap text-[3.6vw] tracking-tighter"> projects and personal development.</h4>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
