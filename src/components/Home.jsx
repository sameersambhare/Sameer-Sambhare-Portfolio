import React from 'react'
import Landing from "./Landing";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";
import Projects from "./Projects";
import Overview from './Overview';
import GSAP1 from "./GSAP1";
import GSAP2 from "./GSAP2";
import GSAP3 from "./GSAP3";
import GSAP4 from "./GSAP4";
import GSAP5 from "./GSAP5";
const Home = () => {
    return (
        <div className='home w-full min-h-screen overflow-hidden relative'>
            <Landing />
            <About />
            <Overview />
            <Projects />
            <Contact />
            <Footer />
            {/* <GSAP5/> */}
            {/* <GSAP4/> */}
            {/* <GSAP3/> */}
            {/* <GSAP2/> */}
            {/* <GSAP1/> */}
        </div>
    )
}

export default Home