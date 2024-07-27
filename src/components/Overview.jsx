import React, { useEffect } from 'react'
import { FaReact } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import { SiExpress } from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import gsap from 'gsap';
import marqueeBanner from '../assets/marqueeBanner.png'
import ScrollTrigger from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
const Overview = () => {
    gsap.registerPlugin(ScrollTrigger)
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
        })
    }, [])
    return (
        <div className="page w-full h-screen p-[5vw]" style={{
            background: "rgb(36,36,36)",
            background: "linear-gradient(180deg, rgba(36,36,36,1) 50%, rgba(9,9,11,1) 100%)"
        }}>
            <div className="outerBox w-full h-full bg-white rounded-[2.5vw] p-[1vw] overflow-x-hidden">
                <div className="bannerBox w-full h-2/3 rounded-[1.9vw] overflow-hidden flex justify-center items-center">
                    <img data-scroll data-scroll-speed=".2" data-scroll-section src={marqueeBanner} alt="" className='w-full object-fill' />
                </div>
                <div className="w-full p-[2vw]">
                    <h1 className='text-[#3D425D] font-bold'>Powered by Advanced Technologies</h1>
                    <p className='text-[#868FA6]'>Implemented innovative projects with a focus on modern development tools and frameworks.</p>
                </div>
                <div className="marquee-slider uppercase flex text-[#353148] text-[2vw] gap-[4vw] font-bold">
                    <div className="object flex items-center gap-[1.2vw]">
                        <SiMongodb />
                        <h1>MongoDb</h1>
                    </div>
                    <div className="object flex items-center gap-[1.2vw]">
                        <SiExpress />
                        <h1>Express</h1>
                    </div>
                    <div className="object flex items-center gap-[1.2vw]">
                        <FaReact />
                        <h1>React</h1>
                    </div>
                    <div className="object flex items-center gap-[1.2vw]">
                        <FaNodeJs />
                        <h1>NodeJs</h1>
                    </div>
                    <div className="object flex items-center gap-[1.2vw]">
                        <SiMongodb />
                        <h1>MongoDb</h1>
                    </div>
                    <div className="object flex items-center gap-[2vw]">
                        <SiExpress />
                        <h1>Express</h1>
                    </div>
                    <div className="object flex items-center gap-[1.2vw]">
                        <FaReact />
                        <h1>React</h1>
                    </div>
                    <div className="object flex items-center gap-[1.2vw]">
                        <FaNodeJs />
                        <h1>NodeJs</h1>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Overview