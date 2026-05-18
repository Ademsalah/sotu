"use client";
import React, { useState, useEffect, useRef } from "react";
import Countdown from "./Countdown";
import axios from "axios";
import ProductItem from "../../ProductItem/ProductItem";
import ProductSkeleton from "../../ProductItem/ProductSkeleton";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useRouter } from "next/navigation";

export default function FlashSales() {
  const [products, setProducts] = useState([]);
  const swiperRef = useRef(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const targetDate = "2024-09-28T00:00:00";
  const router = useRouter();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/products?page=${page}&limit=6&discount=true`,
        );
        setProducts(res.data.data);
        setTotalPages(res.data.totalPages);
      } catch (error) {
        console.log(error);
      }
    };
    if (products.length === 0) fetchProducts();
  }, [page, products.length]);

  return (
    <div className="h-fit sm:h-[550px] relative my-16 ">
      <Image
        height={550}
        width={550}
        src="/images/flashsales/man.jpg"
        alt=""
        className="h-full absolute object-cover -z-10"
      />
      <div className="overlayblue absolute top-0 left-0 w-full h-full -z-10"></div>
      <div className="max-w-screen-xl grid grid-cols-1 sm:grid-cols-3  m-auto gap-4 h-full p-4">
        <div className="flex flex-col justify-center col-span-1 gap-4">
          <p className="text-6xl font-bold figtree text-white mt-4">
            Flash Sales
          </p>
          <p className="text-white figtree text-[21px]">
            Grab the Best Deals on Bathroom & Kitchen Essentials Now!
          </p>
          <Countdown targetDate={targetDate} />
        </div>
        <div className="col-span-2 w-full overflow-hidden py-4">
          <Swiper
            modules={[Navigation, Autoplay]}
            ref={swiperRef}
            spaceBetween={20}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
                spaceBetween: 10,
              },
              640: {
                slidesPerView: 2,
                spaceBetween: 15,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 20,
              },
            }}
            loop={products.length > 3}
            navigation
            className="w-full"
          >
            {products.length > 0
              ? products.map((product) => (
                  <SwiperSlide
                    key={product._id}
                    className="h-auto flex justify-center"
                  >
                    <div className="w-full max-w-sm h-full">
                      <ProductItem
                        product={product}
                        onClick={() =>
                          router.push(`/client/pages/product/${product._id}`)
                        }
                      />
                    </div>
                  </SwiperSlide>
                ))
              : Array.from({ length: 4 }).map((_, index) => (
                  <SwiperSlide
                    key={index}
                    className="h-auto flex justify-center"
                  >
                    <div className="w-full max-w-sm">
                      <ProductSkeleton />
                    </div>
                  </SwiperSlide>
                ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
