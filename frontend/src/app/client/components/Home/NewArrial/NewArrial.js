"use client";

import React, { useState, useEffect } from "react";
import ProductItem from "../../ProductItem/ProductItem";
import axios from "axios";
import ProductSkeleton from "../../ProductItem/ProductSkeleton";
import { useRouter } from "next/navigation";

export default function NewArrial() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const router = useRouter();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8000/api/products?page=${page}&limit=8`,
        );
        setProducts(res.data.data);
        setTotalPages(res.data.totalPages);
      } catch (error) {
        console.log(error);
      }
    };
    fetchProducts();
  }, [page]);
  return (
    <div className="flex flex-col items-center justify-center gap-8 max-w-screen-xl  sm:py-16  mx-auto">
      <p className="text-3xl font-bold">New Arrivals</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4  gap-8">
        {products.length > 0
          ? products.map((product) => (
              <ProductItem
                key={product._id}
                product={product}
                onClick={() =>
                  router.push(`/client/pages/product/${product._id}`)
                }
              />
            ))
          : Array.from({ length: 4 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))}
      </div>
    </div>
  );
}
