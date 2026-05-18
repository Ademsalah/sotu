import React from "react";
import Image from "next/image";
export default function Loading() {
  return (
    <div className="flex space-x-2 justify-center items-center bg-white h-screen dark:invert">
      <Image
        src="/images/logo.png"
        width={260}
        height={280}
        alt="logo"
        className="h-30 w-auto animate-pulse"
      />
    </div>
  );
}
