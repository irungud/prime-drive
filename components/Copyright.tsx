import React from "react";

function Copyright() {
  const currentYear = new Date().getFullYear();
  return (
    <div>
      <div className="px-[8%] md:py-8 py-4 flex items-center justify-center bg-[#450046]">
        <div className="w-full max-w-7xl text-center">
          <p className="text-xs md:text-sm text-white">
            Copyright &copy;{currentYear} - Prime Drive - All Rights Reserved
          </p>
        </div>
      </div>
    </div>
  );
}

export default Copyright;
