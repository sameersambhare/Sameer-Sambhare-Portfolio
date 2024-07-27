import React from "react";

const Footer = () => {
  const currentTime = new Date();
  const year = currentTime.getFullYear();
  return (
    <div className="w-full py-[1vw] bg-black text-[#C6C9CC] items-center justify-center flex">
      <p className="uppercase text-[0.9vw] tracking-wide leading-none font-medium">
        ©SamStudios {year}. All rights reserved.
      </p>
    </div>
  );
};

export default Footer;
