import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { FaBars } from "react-icons/fa6";

function Navbar() {
  return (
    <div>
      <div className="px-[8%] h-20 flex items-center justify-center bg-white">
        <div className="w-full max-w-7xl flex items-center justify-between">
          <Link href="/">
            <Image
              src="/pd-logo.png"
              width={350}
              height={200}
              alt="pd-logo"
              className="md:w-48 w-32 h-auto"
            />
          </Link>
          <nav className="max-sm:hidden">
            <ul className="flex items-center gap-6">
              <Link href="/">
                <li className="text-xs md:text-sm text-neutral-500">Home</li>
              </Link>
              <Link href="/about-us">
                <li className="text-xs md:text-sm text-neutral-500">About</li>
              </Link>
              <Link href="/download">
                <Button className="bg-gradient-to-r from-[#650066] to-[#a400a6] text-white rounded-full px-6 py-6 cursor-pointer texrt-xs md:text-sm">
                  Download
                </Button>
              </Link>
            </ul>
          </nav>
          <Sheet>
            <SheetTrigger className="md:hidden">
              <FaBars className="text-2xl" />
            </SheetTrigger>
            <SheetContent className="bg-white border-none md:hidden">
              <SheetHeader>
                <SheetTitle>
                  <Image
                    src="/pd-logo.png"
                    width={120}
                    height={50}
                    alt="pd-logo"
                  />
                </SheetTitle>
                <ul className="md:mt-10 mt-6 flex flex-col gap-4">
                  <Link href="/">
                    <li className="text-xs text-neutral-500">Home</li>
                  </Link>
                  <Link href="/about-us">
                    <li className="text-xs text-neutral-500">About</li>
                  </Link>
                  <Link href="/download">
                    <Button className="bg-gradient-to-r from-[#650066] to-[#a400a6] text-white rounded-full px-6 w-full h-10 cursor-pointer texrt-xs md:text-sm">
                      Download
                    </Button>
                  </Link>
                </ul>
              </SheetHeader>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
