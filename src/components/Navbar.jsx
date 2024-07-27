import React from "react";
import { Link } from "react-router-dom";
import Resume from '../assets/Resume.pdf'
const Navbar = () => {
  const navMenu = [
    { id: "Contact", url: "/contact" },
    { id: "Projects", url: "/projects" },
    { id: "Home", url: "/" },
  ];
  return (
    <div className="navbar w-full py-[1vw] justify-center flex items-center bg-black text-white fixed top-0 left-0 z-[99]">
      <ul className="flex gap-[3vw] border-white border-[0.01vw] px-[4vw] py-[0.6vw] rounded-full items-center">
        {navMenu.map((item, index) => (
          <li key={index} className="uppercase text-[0.91vw] tracking-tighter leading-none hover:text-[#00D664]">
            <Link to={item.url}>{item.id}</Link>
          </li>
        ))}
        <a href="#" className="uppercase text-[0.91vw] tracking-tighter leading-none hover:text-[#00D664]">Resume</a>
        <li className="uppercase text-[0.91vw] tracking-tighter leading-none cursor-pointer hover:text-[#00D664]">Dark</li>
      </ul>
    </div>
  );
};

export default Navbar;
