import React from 'react'
import gsap from 'gsap';
import WebverseCo from '../assets/WebverseCo.png'
import oneplusClone from '../assets/oneplusClone.png'
import occhi from '../assets/occhi.png';
import oliviaPonton from '../assets/oliviaPonton.png'
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Link } from 'react-router-dom';
const Work = () => {
  gsap.registerPlugin(ScrollTrigger)
  useGSAP(() => {
    gsap.timeline({
      scrollTrigger: {
        trigger: ".WorkStation",
        start: "top top",
        pin: true,
        scrub: 1,
      }
    }).to('.Our', {
      top: 0,
      left: 0,
      translateX: "-50%",
      translateY: "0",
      duration: 1,
    }, "onetime").to('.Work', {
      bottom: 0,
      right: 0,
      translateX: "73%",
      translateY: "120%",
      duration: 1,
    }, "onetime")
      .to('.OurBox', {
        height: 0,
        duration: 1,
      }, "onetime")
      .to('.WorkBox', {
        height: 0,
        duration: 1,
      }, "onetime").to('.ImgBox', {
        boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
      })
      .to('.image1', {
        marginTop: "-170%",
        ease: "none",
        duration: 2,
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
    <div className="WorkStation w-full h-screen relative bg-zinc-950 text-white">
      <div className="w-full h-full flex justify-center flex-col items-center">
        <div className="box w-[65%] h-[60%] relative">
          <h1 className='Our text-[7vw]  absolute z-[3] top-1/2 left-1/2 -translate-x-full -translate-y-1/2'>My</h1>
          <h1 className='Work text-[7vw]  absolute z-[3] top-1/2 left-1/2 -translate-x-0 -translate-y-1/2'>Work</h1>
          <div className="ImgBox overflow-hidden w-full h-full flex flex-col shadow-slate-200">
            <div className="OurBox w-full h-1/2 absolute bg-zinc-950 top-0 left-0"></div>
            <div className="WorkBox w-full h-1/2 bg-zinc-950 absolute right-0 bottom-0"></div>
            <img className='image1 object-cover w-full' src={oliviaPonton} alt="" />
            <img className='image2 object-cover w-full' src={occhi} alt="" />
            <img className='image3 object-cover w-full' src={oneplusClone} alt="" />
            <img className='image4 object-cover w-full' src={WebverseCo} alt="" />
          </div>
        </div>
        <div className="w-full bottom-[2vw] absolute z-[4] flex items-center justify-center">
        <button className="scrollBtn bg-white text-black border-black border-[0.01vw] mt-[2vw] w-[11.2vw] rounded-full flex items-center gap-[1vw] py-[1vw]  px-[2vw]" onMouseEnter={() => { animateScroll() }} onMouseLeave={() => { unAnimateScroll() }}>
          <div className="flex flex-col overflow-hidden h-[1.5vw] w-full">
            <li className="list-none">Checkout</li>
            <Link to="/projects"><li className="list-none">At Projects</li></Link>
          </div>
          <div className="w-[0.5vw] h-[0.5vw] bg-black rounded-full"></div>
        </button>
      </div>
      </div>
    </div>
  )
}

export default Work