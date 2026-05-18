import React from "react";
import Image from "next/image";
import { useDispatch } from "react-redux";
export default function ProductCartRight({
  item,
  decreaseItemQuantity,
  increaseItemQuantity,
  removeItem,
}) {
  const dispatch = useDispatch();
  return (
    <div
      key={item.id}
      className="flex flex-row items-center justify-between py-2 border-b gap-2 border-gray-200"
    >
      <div className="flex items-center flex-row justify-start gap-2 px-2">
        <Image
          src={item.image}
          alt={item.name}
          width={80}
          height={80}
          className="object-contain mr-2 rounded-lg"
        />
        <div className="flex flex-col space-y-1 ">
          <h3 className="text-sm font-medium mb-auto">{item.name}</h3>
        </div>
      </div>
      <div className="flex flex-col items-center justify-between px-4 gap-2 border-gray-300">
        <button
          className="text-[14px] text-red-500 font-semibold"
          onClick={() => dispatch(removeItem(item.id))}
        >
          Remove
        </button>
        <div className="flex gap-4 px-3 py-1 items-center bg-gray-100 rounded-lg ">
          <button onClick={() => dispatch(decreaseItemQuantity(item.id))}>
            -
          </button>
          <span className="text-sm">{item.quantity}</span>
          <button onClick={() => dispatch(increaseItemQuantity(item.id))}>
            +
          </button>
        </div>
        <p className="text-sm text-gray-400">
          {item.quantity} x {item.price} DT
        </p>
      </div>
    </div>
  );
}
