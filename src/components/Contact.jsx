import gsap from 'gsap';
import React, { useEffect } from 'react'
import { MdOutlineMail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
const Contact = () => {
  const socialLinks = [
    { icon: FaLinkedin, id: "sameersambhare", url: "https://www.linkedin.com/in/sameersambhare/" },
    { icon: FaGithub, id: "sameersambhare", url: "https://github.com/sameersambhare" },
    { icon: RiInstagramFill, id: "sameer_30n", url: "https://www.instagram.com/sameer_30n/" }
  ]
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
    <div className='w-full h-screen text-white' style={{
      background: "rgb(9,9,11)",
      background: "linear-gradient(180deg, rgba(9,9,11,1) 65%, rgba(36,36,36,1) 100%)"
    }}>
      <div className="w-full flex flex-col justify-center items-center h-screen">
        <h1 className='text-[9vw] uppercase font-medium'>Connect with me</h1>
        <div className="flex items-center relative gap-[0.5vw]  border-[0.1vw] cursor-pointer border-[#31333C] rounded-full p-[0.5vw] hover:border-white duration-[0.7s]" onMouseEnter={() => { MoveMail() }} onMouseLeave={() => { ReverseMail() }}>
          <MdOutlineMail className='mailIcon bg-[#31333C] p-[0.3vw] rounded-full text-[3vw] absolute top-1/2 -translate-y-1/2 left-[1vw] z-[2]' />
          <a href="mailto:sameersambhare@gmail.com"><h1 className='emailTxt text-[2.5vw] pl-[4vw]'>sameersambhare@gmail.com</h1></a>
        </div>
        <div className="w-full flex items-center gap-[2vw] justify-center px-[3vw] mt-[6vw]  uppercase">
          <h3>Follow Me At </h3>
          {socialLinks.map((item, index) => (
            <div className="flex gap-[0.5vw] items-center ">
              <item.icon className='text-[1.3vw]' />
              <a href={item.url} target='main'>
                <p className='text-[1vw]'>{item.id}</p>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Contact