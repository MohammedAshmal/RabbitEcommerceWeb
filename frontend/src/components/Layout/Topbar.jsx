import React from "react";
import { TbBrandMeta } from "react-icons/tb";
import { IoLogoInstagram } from "react-icons/io";
import { RiTwitterXLine } from "react-icons/ri";

const Topbar = () => {
  return (
    <div className="bg-[#ea2e0e] text-white">
      <div className="container mx-auto flex justify-between items-center py-2 px-4">
        <div className="hidden md:flex items-center space-x-4">
          <a href="#" className="hover:text-gray-300">
            <TbBrandMeta className="h-5 w-5" />
          </a>
          <a href="https://www.instagram.com/dev_sperz?igsh=MXUxdndiOTU2Mmkweg%3D%3D&utm_source=qr" className="hover:text-gray-300">
            <IoLogoInstagram className="h-5 w-5" />
          </a>
          <a href="#" className="hover:text-gray-300">
            <RiTwitterXLine className="h-4 w-4" />
          </a>
        </div>
        <div className="text-sm text-center grow">
          <span>We Ship WorldWide - Fast and Reliable shiping</span>
        </div>
        <div className="text-sm hidden md:block">
          <a href="tel:+94761117411" className="hover:text-gray-300">
            {" "}
            +94 76 111 7411
          </a>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
