"use client";
import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { addItem } from "@/lib/features/cart/cartReducer";
import { openQuikView } from "@/lib/features/quikView/quikViewAction";
import Link from "next/link";
import toast from "react-hot-toast";
import { createWishlist } from "@/utils/wishlistService";
import Image from "next/image";
import QuickView from "./QuickView";

export default function ProductItem({ product, onClick }) {
  const user = useAppSelector((state) => state.auth.token);

  const dispatch = useAppDispatch();

  if (!product) return null; // Return null to avoid rendering anything if the product is not provided

  const handleAddToCart = () => {
    dispatch(addItem(product));
    toast.success("added to cart successfully");
  };

  function handleAddToWishlist() {
    if (user) {
      createWishlist(product._id, user._id).then((data) => {
        toast.success("added to wishlist successfully");
      });
    } else {
      toast.error("please login first");
    }
  }

  function calculateDiscount(price, discount) {
    const priceAfterDiscount = price - (price * discount) / 100;
    return priceAfterDiscount.toFixed(2);
  }
  return (
    <div className="flex flex-col gap-4 hover:cursor-pointer w-full shadow hover:shadow-lg bg-white">
      <div className="flex justify-center p-8 relative">
        {product.discount > 0 && (
          <p className="font-semibold text-sm text-white bg-[#2b4daa] h-12 w-12 rounded-full absolute top-0 right-0 m-4 flex items-center justify-center">
            Sale !
          </p>
        )}
        <img
          src={product.image}
          width={150}
          height={150}
          className=" aspect-square object-contain w-auto h-48"
          alt="Product"
        />
      </div>
      <div className="flex flex-col justify-center p-4 text-center gap-4">
        {/* <Link href={`client/pages/product/${product._id}`}> */}
        <p className="text-gray-800 truncate hover:underline" onClick={onClick}>
          {product.name}
        </p>
        {/* </Link> */}
        <div className="flex flex-row justify-center gap-4">
          <p className="text-gray-400 line-through">{product.price} DT</p>

          <span className="text-md text-gray-800 font-bold underline">
            {calculateDiscount(product.price, product.discount)} DT
          </span>
        </div>
        <div>
          <button
            className="text-[#2b4daa] font-[500] figtree bg-secondary capitalize text-sm px-4 py-2 rounded shadow transition duration-500 uppercase hover:bg-[#2b4daa] hover:text-white"
            onClick={handleAddToCart}
          >
            add to cart
          </button>
        </div>
      </div>
    </div>
  );
}
