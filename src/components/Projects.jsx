import React from 'react'
import img1 from '../assets/img1.jpg';
import img2 from '../assets/img2.jpg';
import img3 from '../assets/img3.jpg';
import img4 from '../assets/img1.jpg';
import maskSvg from '../assets/maskSvg.svg'
import { useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
const Projects = () => {
  const [isHover, setIshover] = useState(false)
  const [maskSize, setMaskSize] = useState(20)
  useGSAP(() => {
    window.addEventListener("mousemove", (e) => {
      gsap.to('.mask', {
        webkitMaskPosition: `${e.x}px ${e.y}px`,
      })
    })
  }, [])
  const projectList = [
    { id: "Vista Hi Reff Designs", image: img1 },
    { id: "Occhi Designs", image: img2 },
    { id: "Ecommerce Website", image: img3 },
    { id: "Proficiency Excellence Analyzer", image: img4 },
  ];
  return (
    <div className='w-full h-screen bg-zinc-900 relative'>
      <div className="w-full h-screen">
        <div className="mask w-full h-full justify-center flex flex-col text-[6vw] cursor-default text-black absolute" style={{ maskImage: `url(${maskSvg})`, backgroundColor: "red", maskRepeat: "no-repeat", maskSize: `${maskSize}px` }}>
          {projectList.map((item, index) => (
            <h1 key={index} onMouseEnter={() => { setIshover(true), setMaskSize(200) }} onMouseLeave={() => { setIshover(false), setMaskSize(20) }}>{item.id}</h1>
          ))}
        </div>
        <div className={`mainPage w-full h-screen flex justify-center flex-col text-[6vw] text-[#F0ECE0]`} >
          {projectList.map((item, index) => (
            <h1 key={index} >{item.id}</h1>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects