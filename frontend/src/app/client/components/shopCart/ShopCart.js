// src/components/OffcanvasCart.js
"use client";
import React, { useState, useEffect } from "react";
import { useAppSelector, useAppDispatch } from "@/lib/hooks";
import ProductCartRight from "./ProductCartRight";
import { useRouter } from "next/navigation";
import {
  decreaseItemQuantity,
  increaseItemQuantity,
  closeCart,
  removeItem,
} from "@/lib/features/cart/cartReducer";
import Link from "next/link";
export default function OffcanvasCart() {
  const [isMounted, setIsMounted] = useState(false);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const isOpen = useAppSelector((state) => state.cart.isOpen);
  const cartItems = useAppSelector((state) => state.cart.items);
  const totalFinal = useAppSelector((state) => state.cart.totalFinal);
  const totalAmount = useAppSelector((state) => state.cart.totalAmount);
  const totalSaving = useAppSelector((state) => state.cart.totalSaving);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return null;
  }
  return (
    <div
      className={`fixed top-0 left-0 w-screen h-screen  ${
        isOpen ? "block " : "hidden"
      }`}
      style={{ zIndex: 9999 }}
    >
      <div
        className={`absolute top-0  right-0 m-2 sm:m-4 sm:top-0 sm:right-0 w-[90vw] h-[85vh]  sm:w-96 sm:h-[calc(100vh-40px)] fade-in-right  bg-white shadow-lg rounded-lg  flex flex-col items-stretch`}
        style={{ zIndex: 9999 }}
      >
        <div className="p-4 flex justify-between items-center">
          <h2 className="text-2xl font-medium text-[#1f1f1f]">Shopping Cart</h2>
          <button
            onClick={() => dispatch(closeCart())}
            className="text-gray-600 text-xl rounded-full transition duration-300 h-8 w-8 flex items-center justify-center  bg-gray-100 hover:text-white hover:bg-[#1f1f1f]"
          >
            <svg
              width="64px"
              height="64px"
              viewBox="-2.4 -2.4 28.80 28.80"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g id="SVGRepo_bgCarrier" strokeWidth={0} />
              <g
                id="SVGRepo_tracerCarrier"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g id="SVGRepo_iconCarrier">
                {" "}
                <rect width={24} height={24} fill="white" />{" "}
                <path
                  d="M7 17L16.8995 7.10051"
                  stroke="#000000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />{" "}
                <path
                  d="M7 7.00001L16.8995 16.8995"
                  stroke="#000000"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />{" "}
              </g>
            </svg>
          </button>
        </div>
        <div className="p-4 flex flex-col gap-4 overflow-y-auto z-0 flex-1 ">
          {cartItems.length > 0 ? (
            cartItems.map((item, index) => (
              <ProductCartRight
                key={item.id + index}
                item={item}
                decreaseItemQuantity={decreaseItemQuantity}
                increaseItemQuantity={increaseItemQuantity}
                removeItem={removeItem}
              />
            ))
          ) : (
            <p className="text-gray-600 text-center my-auto">
              Your cart is empty.
            </p>
          )}
        </div>
        <div
          className="py-4 px-6  z-10 mt-auto grid grid-cols-2 gap-4  "
          style={{ boxShadow: "0px 5px 18px 5px #40485726" }}
        >
          <p className="text-[#1f1f1f] text-sm font-semibold">SubTotal</p>
          <p className="text-[#1f1f1f]  text-sm font-semibold text-end">
            {totalAmount} TND
          </p>
          <p className="text-gray-400 font-normal">Savings</p>
          <p className="text-[#1f1f1f]  text-sm font-semibold text-end">
            {totalSaving} TND
          </p>

          <p className="text-[#1f1f1f] text-xl font-normal">Total</p>
          <p className="text-[#1f1f1f] text-xl font-medium text-end">
            {totalFinal} TND
          </p>
          <button
            onClick={() => router.push("/client/pages/cart")}
            className="border uppercase text-sm border-[#2b4daa]	 text-[#2b4daa] py-3 rounded-xl transition duration-300 hover:bg-[#ffde16] hover:text-prim"
          >
            View Cart
          </button>
          <button
            onClick={() => router.push("/client/pages/cart/checkout")}
            className=" uppercase text-sm bg-[#2b4daa] text-white py-3 rounded-xl transition duration-300 hover:bg-[#ffde16] hover:text-prim"
          >
            Checkout
          </button>
        </div>
      </div>
      <div
        style={{ zIndex: 9998 }}
        className={`fixed inset-0 bg-gray-800 bg-opacity-50 z-50 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => dispatch(closeCart())}
      ></div>
    </div>
  );
}
