import React from "react";
import backgroundImage from "../assets/banner2.png";
const About = () => {
  const mainstyles = {
      backgroundImage: `url(${backgroundImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
  };
  const styles = {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(1px)',
    WebkitBackdropFilter: 'blur(1px)', // For Webkit browsers
    borderRadius: '10px',
  };
  return (
    <div
      style={mainstyles}
      className="w-full h-screen bg-zinc-950 px-[3vw] py-[3vw] overflow-hidden relative"
    >
      <div
        style={styles}
        className="outer-box w-full min-h-[100%] justify-center flex items-center rounded-xl"
      >
        <div className="inner-box justify-center items-center flex flex-col w-[75%]">
          <h1 className="text-[4vw]">About Me</h1>
          <h3 className="text-[2vw] tracking-tighter text-center">
            I am a B.Tech 3rd-year student at Pimpri Chinchwad College of
            Engineering, Pune, specializing in computer science.Driven computer
            engineer and web developer eager to leverage my passion and
            expertise in full-stack development to contribute to organization's
            innovative projects, solutions, and personal development.
          </h3>
        </div>
      </div>
    </div>
  );
};

export default About;
