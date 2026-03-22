import React from 'react';
import { FaReact } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import { SiExpress } from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import gsap from 'gsap';
import marqueeBanner from '../assets/marqueeBanner.png';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

const Overview = () => {
  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    gsap.timeline({
      scrollTrigger: {
        trigger: '.page',
        start: "center center",
        end: "100% center",
        scrub: 1,
      }
    }).to('.marquee-slider', {
      translateX: "-35%",
      duration: 0.6,
      ease: "linear"
    });
  }, []);

  return (
    <section className="page w-full" style={{ background: "linear-gradient(180deg, rgba(36,36,36,1) 50%, rgba(9,9,11,1) 100%)" }}>
      <div className="px-4 py-5 md:hidden">
        <div className="outerBox w-full overflow-x-hidden rounded-[1.6rem] bg-white p-3">
          <div className="bannerBox flex h-[14rem] w-full items-center justify-center overflow-hidden rounded-[1.2rem] bg-[#d8dceb]">
            <img
              data-scroll
              data-scroll-speed=".2"
              data-scroll-section
              src={marqueeBanner}
              alt="Project technology banner"
              className='h-full w-full object-contain object-center'
            />
          </div>
          <div className="w-full px-1 py-4">
            <h1 className='text-base font-bold text-[#3D425D]'>Powered by Advanced Technologies</h1>
            <p className='mt-2 max-w-3xl text-sm leading-relaxed text-[#868FA6]'>Implemented innovative projects with a focus on modern development tools and frameworks.</p>
          </div>
          <div className="marquee-slider flex gap-6 text-xl font-bold uppercase text-[#353148]">
            <div className="object flex items-center gap-3"><SiMongodb /><h1>MongoDb</h1></div>
            <div className="object flex items-center gap-3"><SiExpress /><h1>Express</h1></div>
            <div className="object flex items-center gap-3"><FaReact /><h1>React</h1></div>
            <div className="object flex items-center gap-3"><FaNodeJs /><h1>NodeJs</h1></div>
            <div className="object flex items-center gap-3"><SiMongodb /><h1>MongoDb</h1></div>
            <div className="object flex items-center gap-4"><SiExpress /><h1>Express</h1></div>
            <div className="object flex items-center gap-3"><FaReact /><h1>React</h1></div>
            <div className="object flex items-center gap-3"><FaNodeJs /><h1>NodeJs</h1></div>
          </div>
        </div>
      </div>

      <div className="hidden h-screen w-full p-[5vw] md:block">
        <div className="outerBox h-full w-full overflow-x-hidden rounded-[2.5vw] bg-white p-[1vw]">
          <div className="bannerBox flex h-2/3 w-full items-center justify-center overflow-hidden rounded-[1.9vw]">
            <img data-scroll data-scroll-speed=".2" data-scroll-section src={marqueeBanner} alt="" className='w-full object-fill' />
          </div>
          <div className="w-full p-[2vw]">
            <h1 className='font-bold text-[#3D425D]'>Powered by Advanced Technologies</h1>
            <p className='text-[#868FA6]'>Implemented innovative projects with a focus on modern development tools and frameworks.</p>
          </div>
          <div className="marquee-slider flex gap-[4vw] text-[2vw] font-bold uppercase text-[#353148]">
            <div className="object flex items-center gap-[1.2vw]"><SiMongodb /><h1>MongoDb</h1></div>
            <div className="object flex items-center gap-[1.2vw]"><SiExpress /><h1>Express</h1></div>
            <div className="object flex items-center gap-[1.2vw]"><FaReact /><h1>React</h1></div>
            <div className="object flex items-center gap-[1.2vw]"><FaNodeJs /><h1>NodeJs</h1></div>
            <div className="object flex items-center gap-[1.2vw]"><SiMongodb /><h1>MongoDb</h1></div>
            <div className="object flex items-center gap-[2vw]"><SiExpress /><h1>Express</h1></div>
            <div className="object flex items-center gap-[1.2vw]"><FaReact /><h1>React</h1></div>
            <div className="object flex items-center gap-[1.2vw]"><FaNodeJs /><h1>NodeJs</h1></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Overview;
