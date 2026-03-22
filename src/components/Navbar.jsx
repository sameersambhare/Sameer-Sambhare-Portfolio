import React from "react";
import { Link } from "react-router-dom";
import Resume from "../assets/Resume.pdf";

const Navbar = () => {
  const desktopMenu = [
    { id: "Contact", url: "/contact" },
    { id: "Projects", url: "/projects" },
    { id: "Home", url: "/" },
  ];

  const mobileMenu = [
    { id: "Home", url: "/" },
    { id: "Projects", url: "/projects" },
    { id: "Contact", url: "/contact" },
  ];

  return (
    <header className="navbar fixed top-0 left-0 z-[99] w-full text-white">
      <div className="flex w-full justify-center px-2 pt-2 pb-0 md:hidden">
        <div className="flex w-full items-center justify-center rounded-[1rem] border border-white/10 bg-black/85 px-2 py-2 shadow-[0_14px_34px_rgba(0,0,0,0.24)] backdrop-blur-xl">
          <nav className="w-full">
            <ul className="flex items-center justify-between gap-1 text-[9px] uppercase tracking-[0.16em] text-white/82">
              {mobileMenu.map((item) => (
                <li key={item.id} className="min-w-0 px-1 py-1 leading-none transition-colors duration-300 hover:text-white">
                  <Link to={item.url}>{item.id}</Link>
                </li>
              ))}
              <li className="min-w-0 rounded-full border border-white/12 bg-white/8 px-2 py-1.5 leading-none text-white transition-colors duration-300 hover:bg-white hover:text-black">
                <a href={Resume} target="_blank" rel="noreferrer">
                  Resume
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="hidden w-full justify-center py-[1vw] md:flex">
        <ul className="flex items-center gap-[3vw] rounded-full border-white border-[0.01vw] bg-black px-[4vw] py-[0.6vw]">
          {desktopMenu.map((item) => (
            <li key={item.id} className="uppercase text-[0.91vw] tracking-tighter leading-none hover:text-[#00D664]">
              <Link to={item.url}>{item.id}</Link>
            </li>
          ))}
          <li className="uppercase text-[0.91vw] tracking-tighter leading-none hover:text-[#00D664]">
            <a href={Resume} target="_blank" rel="noreferrer">
              Resume
            </a>
          </li>
          <li className="uppercase text-[0.91vw] tracking-tighter leading-none cursor-pointer hover:text-[#00D664]">Dark</li>
        </ul>
      </div>
    </header>
  );
};

export default Navbar;
