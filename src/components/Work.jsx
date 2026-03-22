import React from 'react';
import gsap from 'gsap';
import WebverseCo from '../assets/WebverseCo.png';
import oneplusClone from '../assets/oneplusClone.png';
import occhi from '../assets/occhi.png';
import oliviaPonton from '../assets/oliviaPonton.png';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Link } from 'react-router-dom';

const Work = () => {
  const mobileButtonRef = React.useRef(null);
  const desktopButtonRef = React.useRef(null);

  gsap.registerPlugin(ScrollTrigger);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      gsap.timeline({
        scrollTrigger: {
          trigger: ".desktop-work",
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
        }, "onetime")
        .to('.ImgBox', {
          boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
        })
        .to('.image1', {
          marginTop: "-170%",
          ease: "none",
          duration: 2,
        });
    });

    mm.add("(max-width: 767px)", () => {
      gsap.timeline({
        scrollTrigger: {
          trigger: ".mobile-work",
          start: "top top",
          end: "+=120%",
          pin: true,
          scrub: 1,
        }
      }).to('.MyMobile', {
        top: 0,
        left: 0,
        xPercent: 0,
        yPercent: -10,
        duration: 1,
      }, "onetime").to('.WorkMobile', {
        top: "auto",
        left: "auto",
        right: 0,
        bottom: 0,
        xPercent: 10,
        yPercent: 12,
        duration: 1,
      }, "onetime")
        .to('.mobile-work .OurBox', {
          height: 0,
          duration: 1,
        }, "onetime")
        .to('.mobile-work .WorkBox', {
          height: 0,
          duration: 1,
        }, "onetime")
        .to('.ImgBoxMobile', {
          boxShadow: "rgba(149, 157, 165, 0.2) 0px 8px 24px",
        })
        .to('.mobile-work .image1', {
          marginTop: "-150%",
          ease: "none",
          duration: 2,
        });
    });

    return () => mm.revert();
  }, []);

  const animateScroll = (buttonRef) => {
    if (!buttonRef.current) return;
    gsap.to(buttonRef.current.querySelectorAll('li'), { y: "-100%", duration: 0.2, ease: "power1.out" });
  };

  const unAnimateScroll = (buttonRef) => {
    if (!buttonRef.current) return;
    gsap.to(buttonRef.current.querySelectorAll('li'), { y: "0%", duration: 0.2, ease: "power1.out" });
  };

  return (
    <section>
      <div className="mobile-work relative w-full min-h-[92svh] bg-zinc-950 px-4 py-6 text-white md:hidden">
        <div className="flex h-full w-full flex-col items-center justify-center">
          <div className="box relative h-[22rem] w-full max-w-5xl overflow-visible">
            <h1 className='MyMobile absolute top-1/2 left-1/2 z-[3] -translate-x-full -translate-y-1/2 text-[16vw] leading-none'>My</h1>
            <h1 className='WorkMobile absolute top-1/2 left-1/2 z-[3] text-[16vw] leading-none'>Work</h1>
            <div className="ImgBoxMobile flex h-full w-full flex-col overflow-hidden shadow-slate-200">
              <div className="OurBox absolute top-0 left-0 h-1/2 w-full bg-zinc-950"></div>
              <div className="WorkBox absolute right-0 bottom-0 h-1/2 w-full bg-zinc-950"></div>
              <img className='image1 h-full w-full object-cover' src={oliviaPonton} alt="Featured project preview" />
              <img className='h-full w-full object-cover' src={occhi} alt="Occhi design project preview" />
              <img className='h-full w-full object-cover' src={oneplusClone} alt="OnePlus clone project preview" />
              <img className='h-full w-full object-cover' src={WebverseCo} alt="WebverseCo project preview" />
            </div>
          </div>
          <div className="z-[4] flex w-full items-center justify-center pt-6">
            <button ref={mobileButtonRef} className="scrollBtn mt-2 flex w-fit items-center gap-3 rounded-full border border-black bg-white px-5 py-3 text-[11px] uppercase tracking-[0.18em] text-black" onMouseEnter={() => animateScroll(mobileButtonRef)} onMouseLeave={() => unAnimateScroll(mobileButtonRef)}>
              <div className="flex h-5 w-full flex-col overflow-hidden">
                <li className="list-none">Checkout</li>
                <Link to="/projects"><li className="list-none">At Projects</li></Link>
              </div>
              <div className="h-2 w-2 rounded-full bg-black"></div>
            </button>
          </div>
        </div>
      </div>

      <div className="desktop-work relative hidden h-screen w-full bg-zinc-950 text-white md:block">
        <div className="flex h-full w-full flex-col items-center justify-center">
          <div className="box relative h-[60%] w-[65%]">
            <h1 className='Our absolute top-1/2 left-1/2 z-[3] -translate-x-full -translate-y-1/2 text-[7vw]'>My</h1>
            <h1 className='Work absolute top-1/2 left-1/2 z-[3] -translate-y-1/2 text-[7vw]'>Work</h1>
            <div className="ImgBox flex h-full w-full flex-col overflow-hidden shadow-slate-200">
              <div className="OurBox absolute top-0 left-0 h-1/2 w-full bg-zinc-950"></div>
              <div className="WorkBox absolute right-0 bottom-0 h-1/2 w-full bg-zinc-950"></div>
              <img className='image1 w-full object-cover' src={oliviaPonton} alt="" />
              <img className='w-full object-cover' src={occhi} alt="" />
              <img className='w-full object-cover' src={oneplusClone} alt="" />
              <img className='w-full object-cover' src={WebverseCo} alt="" />
            </div>
          </div>
          <div className="absolute bottom-[2vw] z-[4] flex w-full items-center justify-center">
            <button ref={desktopButtonRef} className="scrollBtn mt-[2vw] flex w-[11.2vw] items-center gap-[1vw] rounded-full border-black border-[0.01vw] bg-white px-[2vw] py-[1vw] text-black" onMouseEnter={() => animateScroll(desktopButtonRef)} onMouseLeave={() => unAnimateScroll(desktopButtonRef)}>
              <div className="flex h-[1.5vw] w-full flex-col overflow-hidden">
                <li className="list-none">Checkout</li>
                <Link to="/projects"><li className="list-none">At Projects</li></Link>
              </div>
              <div className="h-[0.5vw] w-[0.5vw] rounded-full bg-black"></div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;



