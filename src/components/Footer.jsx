import React from "react";

const Footer = () => {
  const currentTime = new Date();
  const year = currentTime.getFullYear();
  return (
    <div className="flex w-full items-center justify-center bg-black px-4 py-5 text-[#C6C9CC] sm:py-6">
      <p className="text-center text-[10px] font-medium uppercase tracking-[0.24em] sm:text-xs lg:text-sm">
        (c) SamStudios {year}. All rights reserved.
      </p>
    </div>
  );
};

export default Footer;
