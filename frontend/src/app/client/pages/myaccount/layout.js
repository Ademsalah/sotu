import React from "react";
import SideBar from "./components/SideBar";

export default function layout({ children }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-5 py-4 sm:p-4 gap-4">
      <div className="col-span-1 ">
        <SideBar />
      </div>

      <div className="col-span-4">{children}</div>
    </div>
  );
}
