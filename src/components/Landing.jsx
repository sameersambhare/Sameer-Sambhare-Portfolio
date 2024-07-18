import React, { useEffect } from "react";
const Landing = () => {
  return (
    <div className="landing w-full h-screen bg-zinc-950 text-white mt-[60px]">
      <h1 className="headName font-['Neue_Montreal'] text-[8vw] tracking-tighter">
        Sameer Sambhare
      </h1>
      <h3 className="text-[2.5vw]">
        Junior Web Developer at PCCOE ACM Student Club.
      </h3>
      <button className="border-white border-[0.01vw] rounded-full flex items-center gap-[1vw] py-[1vw] px-[2vw]">
        <li className="list-none">Scroll Down</li>
        <div className="w-[0.5vw] h-[0.5vw] bg-white rounded-full"></div>
      </button>
    </div>
  );
};

export default Landing;
