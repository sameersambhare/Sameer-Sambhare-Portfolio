import React from 'react'
import Landing from "./Landing";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";
import Projects from "./Projects";
import Overview from './Overview';
const Home = () => {
    return (
        <div className='home w-full min-h-screen overflow-hidden relative'>
            <Landing />
            <About />
            <Overview />
            <Projects />
            <Contact />
            <Footer />
        </div>
    )
}

export default Home