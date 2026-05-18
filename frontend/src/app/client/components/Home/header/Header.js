import React from "react";
import Carousel from "./Carousel";
import Link from "next/link";

export default function Header() {
  return (
    <div className="grid grid-cols-1  items-center justify-center  relative">
      <Carousel />
    </div>
  );
}
