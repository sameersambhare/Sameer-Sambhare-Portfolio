import React, { useEffect } from 'react'
import img1 from '../assets/img1.jpg';
import img2 from '../assets/img2.jpg';
import img3 from '../assets/img3.jpg';
import img4 from '../assets/img4.jpg';
import gsap from 'gsap';
import occhi from '../assets/occhi.png';
import oliviaPonton from '../assets/oliviaPonton.png'
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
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
      translateX: 0,
      translateY: "0",
      duration: 1,
    }, "onetime").to('.Work', {
      bottom: 0,
      right: 0,
      translateX: "53%",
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
      }, "onetime").to('.image1', {
        marginTop: "-200%",
        ease: "none",
        duration: 2,
      })
  }, [])
  return (
    <div className="WorkStation w-full h-screen relative bg-zinc-950 text-white">
      <div className="w-full h-full flex justify-center items-center">
        <div className="box w-[65%] h-[60%] relative">
          <h1 className='Our text-[6vw]  absolute z-[3] top-1/2 left-1/2 -translate-x-full -translate-y-1/2'>My</h1>
          <h1 className='Work text-[6vw]  absolute z-[3] top-1/2 left-1/2 -translate-x-0 -translate-y-1/2'>Work</h1>
          <div className="ImgBox overflow-hidden w-full h-full flex flex-col">
            <div className="OurBox w-full h-1/2 absolute bg-zinc-950 top-0 left-0"></div>
            <div className="WorkBox w-full h-1/2 bg-zinc-950 absolute right-0 bottom-0"></div>
            <img className='image1 object-cover w-full' src={oliviaPonton} alt="" />
            <img className='image2 object-cover w-full' src={occhi} alt="" />
            <img className='image3 object-cover w-full' src={img3} alt="" />
            <img className='image4 object-cover w-full' src={img4} alt="" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Work