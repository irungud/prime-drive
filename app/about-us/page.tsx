import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { LuPhoneCall } from "react-icons/lu";
import { MdOutlineMarkEmailUnread } from "react-icons/md";

function About() {
  return (
    <div>
      <div className="px-[8%] md:py-8 py-4 flex items-center justify-center">
        <div className="w-full max-w-7xl md:py-20 py-10 flex md:flex-row flex-col items-center md:gap-20 gap-5">
          <div className="w-full">
            <h4 className="md:text-4xl text-2xl font-bold text-neutral-700">
              Prime Drive -{" "}
              <span className="bg-gradient-to-r from-[#650066] to-[#a400a6] bg-clip-text text-transparent">
                Safe & Convenient Cabs & Boda
              </span>
            </h4>
            <p className="text-xs md:text-sm md:mt-8 mt-4 text-neutral-500">
              Prime Drive aims to offer solutions even to the most marginalized
              places. We have drivers across different regions and we are
              reaching out even more regions. We aim to solve the cab problems
              even in the countryside by promoting the cab and boda culture in
              all regions. Where there still are travelling problems, we task
              ourselves with offering affordable solutions and making them
              available to as many people as possible.
            </p>
          </div>
          <div className="w-full">
            <Image
              src="/pd-about-img.png"
              width={650}
              height={650}
              alt="pd-about-img"
              className="w-96 h-auto md:m-auto"
            />
          </div>
        </div>
      </div>

      <div className="px-[8%] md:py-8 py-4 flex items-center justify-center bg-neutral-100">
        <div className="w-full max-w-7xl md:py-20 py-10 text-center">
          <h4 className="md:text-3xl text-xl font-bold max-w-xl text-center mx-auto text-neutral-700">
            We've Made the Whole Booking Process{" "}
            <span className="bg-gradient-to-r from-[#650066] to-[#a400a6] bg-clip-text text-transparent">
              Easy, Secure & Convenient
            </span>
          </h4>
          <p className="text-xs md:text-sm max-w-2xl text-center mx-auto text-neutral-500 md:mt-8 mt-4">
            Upon creating you account, you can start requesting your cab or
            boda. We've simplified the booking process and made the steps
            involved few to give you a chance to book even when you're in a
            hurry. Download our app to get started.
          </p>
          <Link href="/download">
            <Button className="bg-gradient-to-r from-[#650066] to-[#a400a6] text-white rounded-full px-6 py-6 cursor-pointer texrt-xs md:text-sm md:mt-8 mt-4">
              Download App
            </Button>
          </Link>
        </div>
      </div>

      <div className="px-[8%] md:py-8 py-4 flex items-center justify-center">
        <div className="w-full max-w-7xl md:py-20 py-10 flex md:flex-row flex-col items-center md:gap-20 gap-5">
          <div className="w-full">
            <h4 className="md:text-4xl text-2xl font-bold text-neutral-700">
              Get Support From our Reliable{" "}
              <span className="bg-gradient-to-r from-[#650066] to-[#a400a6] bg-clip-text text-transparent">
                Customer Service
              </span>
            </h4>
            <p className="text-xs md:text-sm md:mt-8 mt-4 text-neutral-500">
              In case you're stuck, our customer service team is always willing
              to help you as fast as possible. Reach us through your prefered
              mode, whether it's a phone call or email, we are okay with both.
            </p>
            <ul className="flex flex-col md:gap-2 gap-1 md:mt-8 mt-4">
              <li className="flex items-center md:gap-2 gap-1 text-xs md:text-sm">
                <span className="w-7 h-7 rounded-full bg-gradient-to-r from-[#650066] to-[#a400a6] flex items-center justify-center">
                  <LuPhoneCall className="text-white md:text-sm text-xs" />
                </span>
                <p className="text-neutral-500">+254 796 299 997</p>
              </li>
              <li className="flex items-center md:gap-2 gap-1 text-xs md:text-sm">
                <span className="w-7 h-7 rounded-full bg-gradient-to-r from-[#650066] to-[#a400a6] flex items-center justify-center">
                  <MdOutlineMarkEmailUnread className="text-white text-xs md:text-sm" />
                </span>
                <p className="text-neutral-500">support@primedrive.com</p>
              </li>
            </ul>
          </div>
          <div className="w-full">
            <Image
              src="/pd-customer-service.png"
              width={650}
              height={650}
              alt="pd-customer-service"
              className="w-96 h-auto md:m-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
