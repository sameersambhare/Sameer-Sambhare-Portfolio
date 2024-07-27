import React from 'react'
import Landing from "./Landing";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";
import Projects from "./Projects";
import Overview from './Overview';
import Work from './Work';
import Projects2 from './Projects2';
const Home = () => {
    return (
        <div className='home w-full min-h-screen overflow-hidden relative'>
            <Landing />
            <About />
            <Overview />
            {/* <Projects2 /> */}
            {/* <Projects /> */}
            <Work />
            <Contact />
            <Footer />
        </div>
    )
}

export default Home