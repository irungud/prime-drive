import { Button } from "@/components/ui/button";
import Image from "next/image";
import React from "react";

function Download() {
  return (
    <div>
      <div className="px-[8%] md:py-8 py-4 flex items-center justify-center">
        <div className="w-full max-w-7xl md:py-20 py-10 flex md:flex-row flex-col items-center md:gap-20 gap-5">
          <div className="w-full">
            <h4 className="md:text-4xl text-2xl font-bold text-neutral-700">
              Visit PlayStore or AppStore to{" "}
              <span className="bg-gradient-to-r from-[#650066] to-[#a400a6] bg-clip-text text-transparent">
                Download our App
              </span>
            </h4>
            <p className="text-xs md:text-sm md:mt-8 mt-4 text-neutral-500">
              For convenience purposes, we have made the available for both
              Android and iOS phone users. Therefore, for Android phone users,
              the app is available on Google Playstore. If you're using a iOS
              powered device, you can get the app from Apple's AppStore.
            </p>
          </div>
          <div className="w-full">
            <Image
              src="/pd-play-store.png"
              width={650}
              height={650}
              alt="pd-play-store"
              className="w-96 h-auto md:m-auto"
            />
          </div>
        </div>
      </div>

      <div className="px-[8%] md:py-8 py-4 flex items-center justify-center bg-neutral-100">
        <div className="w-full max-w-7xl md:py-20 py-10 text-center">
          <h4 className="md:text-4xl text-2xl max-w-xl font-bold mx-auto text-neutral-700">
            Help Us Improve Our App. Share Your{" "}
            <span className="bg-gradient-to-r from-[#650066] to-[#a400a6] bg-clip-text text-transparent">
              Feedback With Us
            </span>
          </h4>
          <p className="text-xs md:text-sm max-w-2xl mx-auto md:mt-8 mt-4 text-neutral-500">
            Share your experience with Prime Drive App. We're you happy? We're
            you stuck? Your feedback helps us improve the app. We accesp all
            feedback from our app users, for every feedback counts. We'll be
            happy to implement your recommendation.
          </p>
          <Button className="bg-gradient-to-r from-[#650066] to-[#a400a6] text-white rounded-full px-6 py-6 cursor-pointer texrt-xs md:text-sm md:mt-8 mt-4">
            Share Feedback
          </Button>
        </div>
      </div>

      <div className="px-[8%] md:py-8 py-4 flex items-center justify-center">
        <div className="w-full max-w-7xl md:py-20 py-10 flex md:flex-row flex-col items-center md:gap-20 gap-5">
          <div className="w-full">
            <h4 className="md:text-4xl text-2xl font-bold text-neutral-700">
              Happy With Our App? Give Us a{" "}
              <span className="bg-gradient-to-r from-[#650066] to-[#a400a6] bg-clip-text text-transparent">
                5-Star Rating
              </span>
            </h4>
            <p className="text-xs md:text-sm md:mt-8 mt-4 text-neutral-500">
              Share your satisfaction with our app on Google PlayStore and on
              AppStore. This helps other users who are finding the app for the
              first time on those platforms to know how it feels like to have
              the app. Don't forget a nice message after the 5-star rating
            </p>
            <Button className="bg-gradient-to-r from-[#650066] to-[#a400a6] text-white rounded-full px-6 py-6 cursor-pointer texrt-xs md:text-sm md:mt-8 mt-4">
              Rate App
            </Button>
          </div>
          <div className="w-full">
            <Image
              src="/pd-happy-customer.png"
              width={650}
              height={650}
              alt="pd-happy-customer"
              className="w-96 h-auto md:m-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Download;
