import gsap from 'gsap';
import React, { useEffect } from 'react'
import { MdOutlineMail } from "react-icons/md";
const Contact = () => {
  const MoveMail = () => {
    gsap.to('.emailTxt', {
      paddingLeft: "1vw",
      paddingRight: "4vw",
      duration: 1,
    })
    gsap.to('.mailIcon', {
      left: "34.5vw",
      rotate: 360,
      duration: 0.5,
      ease: "power1.out"
    })
  }
  const ReverseMail = () => {
    gsap.to('.emailTxt', {
      paddingLeft: "4vw",
      paddingRight: "1vw",
      duration: 1,
    });
    gsap.to('.mailIcon', {
      left: "1vw",
      rotate: -360,
      duration: 0.5,
    });
  };
  return (
    <div className='w-full h-screen bg-[#0D0D11] text-white'>
      <div className="w-full flex flex-col justify-center items-center h-screen">
        <h1 className='text-[9vw] uppercase font-medium'>Connect with me</h1>
        <div className="flex items-center relative gap-[0.5vw]  border-[0.1vw] cursor-pointer border-[#31333C] rounded-full p-[0.5vw] hover:border-white duration-[0.7s]" onMouseEnter={() => { MoveMail() }} onMouseLeave={() => { ReverseMail() }}>
          <MdOutlineMail className='mailIcon bg-[#31333C] p-[0.3vw] rounded-full text-[3vw] absolute top-1/2 -translate-y-1/2 left-[1vw] z-[2]' />
          <a href="mailto:sameersambhare@gmail.com"><h1 className='emailTxt text-[2.5vw] pl-[4vw]'>sameersambhare@gmail.com</h1></a>
        </div>
      </div>
    </div>
  )
}

export default Contact