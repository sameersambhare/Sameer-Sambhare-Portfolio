import gsap from 'gsap';
import React, { useRef } from 'react';
import { MdOutlineMail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";

const Contact = () => {
  const emailPillRef = useRef(null);
  const emailIconTrackRef = useRef(null);
  const emailTextRef = useRef(null);
  const socialLinks = [
    { icon: FaLinkedin, id: "sameersambhare", url: "https://www.linkedin.com/in/sameersambhare/" },
    { icon: FaGithub, id: "sameersambhare", url: "https://github.com/sameersambhare" },
    { icon: RiInstagramFill, id: "sameer_30n", url: "https://www.instagram.com/sameer_30n/" }
  ];

  const moveMailMobile = () => {
    if (!emailPillRef.current || !emailIconTrackRef.current || !emailTextRef.current) return;

    const pillWidth = emailPillRef.current.offsetWidth;
    const iconWidth = emailIconTrackRef.current.offsetWidth;
    const iconTravel = Math.max(pillWidth - iconWidth - 24, 0);

    gsap.to(emailTextRef.current, { x: -12, duration: 1, ease: "power2.out" });
    gsap.to(emailIconTrackRef.current, { x: iconTravel, rotate: 360, duration: 0.5, ease: "power1.out" });
  };

  const reverseMailMobile = () => {
    if (!emailIconTrackRef.current || !emailTextRef.current) return;

    gsap.to(emailTextRef.current, { x: 0, duration: 1, ease: "power2.out" });
    gsap.to(emailIconTrackRef.current, { x: 0, rotate: -360, duration: 0.5 });
  };

  const MoveMail = () => {
    gsap.to('.emailTxtDesktop', {
      paddingLeft: "1vw",
      paddingRight: "4vw",
      duration: 1,
    });
    gsap.to('.mailIconDesktop', {
      left: "34.5vw",
      rotate: 360,
      duration: 0.5,
      ease: "power1.out"
    });
  };

  const ReverseMail = () => {
    gsap.to('.emailTxtDesktop', {
      paddingLeft: "4vw",
      paddingRight: "1vw",
      duration: 1,
    });
    gsap.to('.mailIconDesktop', {
      left: "1vw",
      rotate: -360,
      duration: 0.5,
    });
  };

  return (
    <section style={{ background: "linear-gradient(180deg, rgba(9,9,11,1) 65%, rgba(36,36,36,1) 100%)" }}>
      <div className='w-full px-4 pb-8 pt-14 text-white md:hidden'>
        <div className="flex w-full flex-col items-center justify-start pt-2">
          <h1 className='max-w-[8ch] text-center text-[13vw] font-medium uppercase leading-[0.92]'>Connect with me</h1>
          <div
            ref={emailPillRef}
            className="mt-5 flex w-full max-w-3xl items-center justify-center rounded-[1.6rem] border border-[#31333C] px-3 py-3 transition-colors duration-700 hover:border-white"
            onMouseEnter={moveMailMobile}
            onMouseLeave={reverseMailMobile}
          >
            <div className="relative flex w-full items-center justify-center rounded-full">
              <span ref={emailIconTrackRef} className="absolute left-0 top-1/2 z-[2] -translate-y-1/2">
                <MdOutlineMail className='rounded-full bg-[#31333C] p-2 text-3xl' />
              </span>
              <a href="mailto:sameersambhare@gmail.com" className="block w-full pl-12 pr-3 text-center">
                <h1 ref={emailTextRef} className='break-all text-base'>sameersambhare@gmail.com</h1>
              </a>
            </div>
          </div>
          <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 px-3 uppercase">
            <h3 className="text-[11px] tracking-[0.25em] text-zinc-400">Follow Me At</h3>
            {socialLinks.map((item, index) => (
              <div className="flex items-center gap-2" key={index}>
                <item.icon className='text-sm' />
                <a href={item.url} target='_blank' rel="noreferrer">
                  <p className='text-sm'>{item.id}</p>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className='hidden h-screen w-full text-white md:block'>
        <div className="flex h-screen w-full flex-col items-center justify-center">
          <h1 className='text-[9vw] uppercase font-medium'>Connect with me</h1>
          <div className="flex items-center relative gap-[0.5vw] border-[0.1vw] cursor-pointer border-[#31333C] rounded-full p-[0.5vw] hover:border-white duration-[0.7s]" onMouseEnter={MoveMail} onMouseLeave={ReverseMail}>
            <MdOutlineMail className='mailIconDesktop bg-[#31333C] p-[0.3vw] rounded-full text-[3vw] absolute top-1/2 -translate-y-1/2 left-[1vw] z-[2]' />
            <a href="mailto:sameersambhare@gmail.com"><h1 className='emailTxtDesktop text-[2.5vw] pl-[4vw]'>sameersambhare@gmail.com</h1></a>
          </div>
          <div className="mt-[6vw] flex w-full items-center justify-center gap-[2vw] px-[3vw] uppercase">
            <h3>Follow Me At </h3>
            {socialLinks.map((item, index) => (
              <div className="flex items-center gap-[0.5vw]" key={index}>
                <item.icon className='text-[1.3vw]' />
                <a href={item.url} target='_blank' rel="noreferrer">
                  <p className='text-[1vw]'>{item.id}</p>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
