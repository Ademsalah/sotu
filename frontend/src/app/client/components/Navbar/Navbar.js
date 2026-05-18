"use client";
import React from "react";
import Link from "next/link";
import SearchInput from "./SearchInput";
import Image from "next/image";
import SideBar from "./SideBar";
import DropDown from "./DropDown";
import WishListIcon from "./WishListIcon";
import TopBanner from "../topBanner/TopBanner";
import CartButton from "./CartButton";

export default function Navbar() {
  return (
    <header className={`bg-white  z-40  sticky sm:relative top-0 `}>
      <TopBanner />
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8  ">
        <div className="flex h-16 sm:h-20 items-center w-full justify-between">
          <div className="hidden md:flex items-center ">
            <Link href="/" className="block text-teal-600">
              <span className="sr-only">Home</span>
              <Image
                src="/images/logo.png"
                width={260}
                height={280}
                alt="logo"
                className="h-20 w-auto "
              />
            </Link>
          </div>

          <div className="hidden lg:flex mx-auto  flex-row gap-4 items-center ">
            <p className="text-nowrap text-gray-600 font-semibold ">
              Service Client: 71 349 742
            </p>
            <SearchInput />
          </div>
          <SideBar />
          <div className="flex items-center sm:hidden">
            <Link href="/" className="block text-teal-600">
              <span className="sr-only">Home</span>
              <Image
                src="/images/logo.png"
                width={260}
                height={280}
                alt="logo"
                className="h-20 w-auto "
              />
            </Link>
          </div>
          <div className="flex items-center  lg:w-auto gap-2 sm:gap-4">
            <div className=" flex flex flex-row gap-2 sm:gap-4 items-center mx-auto  lg:mx-0">
              <DropDown />

              <WishListIcon />
              <CartButton />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
