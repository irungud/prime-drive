import React from "react";
import { SlSocialFacebook } from "react-icons/sl";
import { RxInstagramLogo } from "react-icons/rx";
import { FaXTwitter } from "react-icons/fa6";
import { RiTiktokLine } from "react-icons/ri";

function Footer() {
  return (
    <div>
      <div className="px-[8%] md:py-8 py-4 flex items-center justify-center bg-[#650066]">
        <div className="w-full max-w-7xl md:py-20 py-10">
          <div className="flex items-center justify-center md:gap-5 gap-2">
            <div className="flex items-center md:gap-2 gap-1">
              <span className="md:w-12 w-8 md:h-12 h-8 rounded-full bg-[#450046] border border-[#450046] flex items-center justify-center">
                <SlSocialFacebook className="text-white md:text-2xl text-lg" />
              </span>
              <span className="md:w-12 w-8 md:h-12 h-8 rounded-full bg-[#450046] border border-[#450046] flex items-center justify-center">
                <RxInstagramLogo className="text-white md:text-2xl text-lg" />
              </span>
              <span className="md:w-12 w-8 md:h-12 h-8 rounded-full bg-[#450046] border border-[#450046] flex items-center justify-center">
                <FaXTwitter className="text-white md:text-2xl text-lg" />
              </span>
              <span className="md:w-12 w-8 md:h-12 h-8 rounded-full bg-[#450046] border border-[#450046] flex items-center justify-center">
                <RiTiktokLine className="text-white md:text-2xl text-lg" />
              </span>
            </div>
            <p className="text-white md:text-lg text-sm font-semibold">
              @primedrive
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
