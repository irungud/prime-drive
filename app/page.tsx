import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { AiOutlineSafety } from "react-icons/ai";
import { LuAlarmClockCheck, LuClipboardCheck } from "react-icons/lu";
import { SlSocialSpotify } from "react-icons/sl";

function Home() {
  return (
    <div>
      <div className="px-[8%] md:py-8 py-4 flex items-center justify-center">
        <div className="w-full max-w-7xl md:py-20 py-10 flex md:flex-row flex-col items-center md:gap-20 gap-5">
          <div className="w-full">
            <h4 className="md:text-4xl text-2xl font-bold text-neutral-700">
              Safe and Efficient Travelling Solutions{" "}
              <span className="bg-gradient-to-r from-[#650066] to-[#a400a6] bg-clip-text text-transparent">
                Across All Regions
              </span>
            </h4>
            <p className="text-xs md:text-sm md:mt-8 mt-4 text-neutral-500">
              Prime Drive aims to offer solutions even to the most marginalized
              places. We have drivers across different regions and we are
              reaching out even more regions. We aim to solve the cab problems
              even in the countryside by promoting the cab and boda culture in
              all regions...
            </p>
            <Link href="/">
              <Button className="bg-gradient-to-r from-[#650066] to-[#a400a6] text-white rounded-full px-6 py-6 cursor-pointer texrt-xs md:text-sm md:mt-8 mt-4">
                Learn More
              </Button>
            </Link>
          </div>
          <div className="w-full">
            <Image
              src="/pd-home-hero.png"
              width={650}
              height={650}
              alt="pd-home-hero"
              className="w-96 h-auto md:m-auto"
            />
          </div>
        </div>
      </div>

      <div className="px-[8%] md:py-8 py-4 flex items-center justify-center bg-neutral-100">
        <div className="w-full max-w-7xl md:py-20 py-10 flex md:flex-row flex-col md:gap-4 gap-2">
          <div className="w-full border border-neutral-200 md:p-4 p-2 bg-white rounded-2xl">
            <span className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#650066] to-[#a400a6] flex items-center justify-center">
              <LuAlarmClockCheck className="text-white md:text-xl text-lg" />
            </span>
            <h4 className="md:text-xl text-lg font-bold md:mt-2 mt-1 text-neutral-700">
              Save Time
            </h4>
            <p className="text-xs md:text-sm md:mt-4 mt-2 text-neutral-500">
              We locate you the best available route to enable you get to your
              desired destination on time. Get your next appointment on time
              with Prime Drive.
            </p>
          </div>
          <div className="w-full border border-neutral-200 md:p-4 p-2 bg-white rounded-2xl">
            <span className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#650066] to-[#a400a6] flex items-center justify-center">
              <AiOutlineSafety className="text-white md:text-xl text-lg" />
            </span>
            <h4 className="md:text-xl text-lg font-bold md:mt-2 mt-1 text-neutral-700">
              Travel Safely
            </h4>
            <p className="text-xs md:text-sm md:mt-4 mt-2 text-neutral-500">
              We have experienced and trusted drivers and riders, who are
              professional at their job and ensure that all our customers arrive
              safely.
            </p>
          </div>
          <div className="w-full border border-neutral-200 md:p-4 p-2 bg-white rounded-2xl">
            <span className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#650066] to-[#a400a6] flex items-center justify-center">
              <LuClipboardCheck className="text-white md:text-xl text-lg" />
            </span>
            <h4 className="md:text-xl text-lg font-bold md:mt-2 mt-1 text-neutral-700">
              Books Easily
            </h4>
            <p className="text-xs md:text-sm md:mt-4 mt-2 text-neutral-500">
              Yes, Booking is as easy as 1,2,3. Making the booking process easy
              saves you more time. Easy booking enables you to book even when
              you're busy.
            </p>
          </div>
          <div className="w-full border border-neutral-200 md:p-4 p-2 bg-white rounded-2xl">
            <span className="w-10 h-10 rounded-lg bg-gradient-to-r from-[#650066] to-[#a400a6] flex items-center justify-center">
              <SlSocialSpotify className="text-white md:text-xl text-lg" />
            </span>
            <h4 className="md:text-xl text-lg font-bold md:mt-2 mt-1 text-neutral-700">
              Approve Playlist
            </h4>
            <p className="text-xs md:text-sm md:mt-4 mt-2 text-neutral-500">
              We give our customers a chance to play their favorite music when
              travelling in our cabs. Set the mood for your next event with your
              playlist.
            </p>
          </div>
        </div>
      </div>

      <div className="px-[8%] md:py-8 py-4 flex items-center justify-center">
        <div className="w-full max-w-7xl md:py-20 py-10 text-center">
          <h4 className="md:text-4xl text-2xl font-bold max-w-xl mx-auto text-neutral-700">
            Prime Drive App{" "}
            <span className="bg-gradient-to-r from-[#650066] to-[#a400a6] bg-clip-text text-transparent">
              Launch Coming Soon
            </span>
          </h4>
          <p className="text-xs md:text-sm max-w-2xl mx-auto md:mt-6 mt-3 text-neutral-500">
            Are you aware of our Mega Laucnh Event? Don't be left behind,
            subscribe today to get notified of the launch details. The event
            will be big, full of exciting tech stuff, networking and learning.
            Through this event, you'll get to know how much you can get done
            with your Prime Drive App.
          </p>
          <Link href="/#get-notified">
            <Button className="bg-gradient-to-r from-[#650066] to-[#a400a6] text-white rounded-full px-6 py-6 cursor-pointer texrt-xs md:text-sm md:mt-8 mt-4">
              Get Notified
            </Button>
          </Link>
        </div>
      </div>

      <div className="px-[8%] md:py-8 py-4 flex items-center justify-center bg-neutral-100">
        <div className="w-full max-w-7xl md:py-20 py-10 flex items-center md:flex-row flex-col md:gap-20 gap-5">
          <div className="w-full">
            <h4 className="md:text-4xl text-2xl font-bold text-neutral-700">
              We've Made it Easy For You To Know{" "}
              <span className="bg-gradient-to-r from-[#650066] to-[#a400a6] bg-clip-text text-transparent">
                How Far Your Cab Is
              </span>
            </h4>
            <p className="text-xs md:text-sm md:mt-8 mt-4 text-neutral-500">
              Did a rider lie to you about how far they are? Those days are
              gone. With the Prime Drive App, you'll be able to know how far the
              driver or rider is. This saves you from unwanted frustrations and
              anxiety.
            </p>
            <Link href="/#get-notified">
              <Button className="bg-gradient-to-r from-[#650066] to-[#a400a6] text-white rounded-full px-6 py-6 cursor-pointer texrt-xs md:text-sm md:mt-8 mt-4">
                Download App
              </Button>
            </Link>
          </div>
          <div className="w-full">
            <Image
              src="/pd-phone-img.png"
              width={650}
              height={650}
              alt="pd-home-hero"
              className="w-96 h-auto md:m-auto"
            />
          </div>
        </div>
      </div>

      <div
        id="get-notified"
        className="px-[8%] md:py-8 py-4 flex items-center justify-center"
      >
        <div className="w-full max-w-7xl md:py-20 py-10 text-center">
          <h4 className="md:text-3xl text-xl font-bold text-neutral-700">
            Subscribe to Our{" "}
            <span className="bg-gradient-to-r from-[#650066] to-[#a400a6] bg-clip-text text-transparent">
              Newsletter
            </span>
          </h4>
          <p className="text-xs md:text-sm md:mt-2 mt-1 text-neutral-500">
            Get Notified of Our App Launch & Other Updates
          </p>
          <form
            action=""
            className="flex flex-row items-center justify-center md:mt-8 mt-4"
          >
            <input
              type="email"
              placeholder="Enter Your Email"
              className="bg-white border-y border-l rounded-l-full px-6 border-neutral-300 focus:ring-4 focus:ring-neutral-200 md:w-96 md:h-12 h-10 outline-none text-xs md:text-sm"
            />
            <Button className="bg-gradient-to-r from-[#650066] to-[#a400a6] md:h-12 h-10 rounded-l-none rounded-r-full text-white md:w-28 w-24">
              Subscribe
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Home;
