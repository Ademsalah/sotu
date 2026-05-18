"use client";
import React, { useState, useEffect } from "react";
import ProductItem from "../../components/ProductItem/ProductItem";
import Filter from "../../components/filter/Filter";
import Pagination from "../../components/Pagination/Pagination";
import { useRouter, useSearchParams } from "next/navigation";
import ProductSkeleton from "../../components/ProductItem/ProductSkeleton";
import axios from "axios";
import Link from "next/link";

export default function Products() {
  const searchParams = useSearchParams();

  const category = searchParams.get("category");
  const [products, setProducts] = useState([]);
  const [discount, setDiscounts] = useState(
    searchParams.get("discount") || false,
  );
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [totalPages, setTotalPages] = useState(1);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [markList, setMarkList] = useState([]);
  const [stock, setStock] = useState("");
  const [mark, setMark] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [sortField, setSortField] = useState(""); // New state for sorting
  const [sortOrder, setSortOrder] = useState(""); // New state for sorting
  const router = useRouter();

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: "8",
        discount: discount,
        category: category ?? "",
        minPrice: minPrice !== "" ? minPrice : "",
        maxPrice: maxPrice !== "" ? maxPrice : "",
        stock: stock !== "" ? stock : "",
        mark: mark !== "" ? mark : "",
        sortField: sortField || "", // Include sorting field
        sortOrder: sortOrder || "", // Include sorting order
      });

      try {
        const res = await axios.get(
          `http://localhost:8000/api/products?${queryParams.toString()}`,
        );
        setIsLoading(false);
        setProducts(res.data.data);
        setTotalPages(res.data.totalPages);
        setMarkList([
          ...new Set(
            res.data.data.map((product) => product.mark).filter(Boolean),
          ),
        ]);
      } catch (error) {
        console.log(error.message);
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [
    page,
    discount,
    category,
    minPrice,
    maxPrice,
    stock,
    mark,
    sortField,
    sortOrder,
  ]);

  const handleDelete = async (id) => {
    const res = await fetch(`http://localhost:8000/api/products/${id}`, {
      method: "DELETE",
    });

    if (res.ok) {
      setProducts(products.filter((product) => product._id !== id));
    } else {
      console.error("Failed to delete product");
    }
  };

  const handleSortChange = (field, order) => {
    setSortField(field);
    setSortOrder(order);
    setIsOpen(false);
  };

  return (
    <div className="space-y-8 pb-8">
      <div className="h-64 sm:h-[400px] overflow-hidden relative">
        <img
          src="/images/shopBanner.jpg"
          alt="banner"
          className="w-full h-full object-cover absolute inset-0 object-center"
        />
        <div className="z-10 absolute inset-0 flex flex-col items-center justify-center gap-4">
          <h1 className="text-4xl sm:text-6xl font-bold  text-white ">Shop</h1>
          <h1 className="text-xl sm:text-2xl font-semibobold  text-white ">
            Elevate Your Space, Transform Your Life
          </h1>
        </div>
        <div className="bg-black/50 absolute inset-0 w-full h-full"></div>
      </div>
      <div className="flex flex-col gap-4 relative max-w-screen-xl mx-auto mb-16 p-4 sm:p-0">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-7  lg:gap-8">
          <div className="rounded-lg px-0 sm:px-4 lg:col-span-2 space-y-4">
            <ul className="hidden sm:flex flex-col bg-white p-8 gap-4 border border-gray-200 ">
              <p className="text-xl font-[400]">Categories</p>
              <Link
                href="/client/pages/product?category=BathroomTools"
                className="py-2 cursor-pointer flex flex-row items-center transition duration-300 gap-4 border-b border-gray-200 hover:border-blue-700"
              >
                <li className="py-2 cursor-pointer flex flex-row items-center transition duration-300 gap-4 border-b border-gray-200 hover:border-blue-700">
                  <svg
                    fill="#2b4daa"
                    className="w-6 h-6"
                    viewBox="0 0 32 32"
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
                      <title />{" "}
                      <g data-name="Layer 2" id="Layer_2">
                        {" "}
                        <path d="M28.5,14H28V4.1A3.1,3.1,0,0,0,24.9,1H22.4A2.39,2.39,0,0,0,20,3.4v.74A4,4,0,0,0,17,8V9a1,1,0,0,0,1,1h6a1,1,0,0,0,1-1V8a4,4,0,0,0-3-3.86V3.4a.4.4,0,0,1,.4-.4h2.5A1.11,1.11,0,0,1,26,4.1V14H3.5A2.49,2.49,0,0,0,2,18.49v3a6.58,6.58,0,0,0,4.38,6.18L5.17,29.45a1,1,0,0,0,.28,1.38A.94.94,0,0,0,6,31a1,1,0,0,0,.83-.45L8.54,28H23.46l1.71,2.55A1,1,0,0,0,26,31a.94.94,0,0,0,.55-.17,1,1,0,0,0,.28-1.38l-1.21-1.83A6.58,6.58,0,0,0,30,21.44v-3A2.49,2.49,0,0,0,28.5,14ZM23,8H19a2,2,0,0,1,4,0ZM3.5,16h25a.5.5,0,0,1,0,1H3.5a.5.5,0,0,1,0-1ZM28,21.44A4.57,4.57,0,0,1,23.44,26H8.56A4.57,4.57,0,0,1,4,21.44V19H28Z" />{" "}
                      </g>{" "}
                    </g>
                  </svg>

                  <span>Bathroom Tools</span>
                </li>
              </Link>
              {/* <li className="py-2 cursor-pointer flex flex-row items-center transition duration-300 gap-4 border-b border-gray-200 hover:border-blue-700">
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 32 32"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                >
                  <g id="SVGRepo_bgCarrier" strokeWidth={0} />
                  <g
                    id="SVGRepo_tracerCarrier"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <g id="SVGRepo_iconCarrier">
                    {" "}
                    <path
                      fill="#2b4daa"
                      d="M21.5 11v-1a1 1 0 00-.962.725L21.5 11zm5.5 0h1a.999.999 0 00-.106-.447L27 11zM5 11l-.894-.447A1 1 0 004 11h1zm5.5 0l.961-.275A1 1 0 0010.5 10v1zM5 19H4a1 1 0 001 1v-1zm22 0v1a1 1 0 001-1h-1zM8 5V4a1 1 0 00-.894.553L8 5zm16 0l.894-.447A1 1 0 0024 4v1zm2 9.5a1 1 0 102 0h-2zM4 14a1 1 0 102 0H4zm0-1v11h2V13H4zm0 11c0 1.075.528 2.067 1.23 2.77C5.933 27.473 6.925 28 8 28v-2c-.425 0-.933-.223-1.355-.645C6.222 24.933 6 24.425 6 24H4zm4 4h16v-2H8v2zm16 0c1.075 0 2.067-.527 2.77-1.23.703-.703 1.23-1.695 1.23-2.77h-2c0 .425-.223.933-.645 1.355-.422.422-.93.645-1.355.645v2zm4-4V13h-2v11h2zm-12-8.5c2.547 0 4.182-1.005 5.17-2.07.484-.52.8-1.041.998-1.436a5.28 5.28 0 00.285-.691 1.307 1.307 0 00.007-.023v-.003l.001-.001L21.5 11a87.01 87.01 0 01-.961-.276v-.003l.001-.002v-.002l-.002.01a3.259 3.259 0 01-.159.373c-.13.261-.346.615-.674.97-.637.685-1.752 1.43-3.705 1.43v2zm5.5-3.5H27v-2h-5.5v2zM5 12h5.5v-2H5v2zm5.5-1a78.07 78.07 0 00-.961.276v.004l.003.006a1.573 1.573 0 00.02.066c.013.038.03.09.054.152.047.124.117.292.216.49a6.2 6.2 0 00.998 1.437c.988 1.064 2.623 2.069 5.17 2.069v-2c-1.953 0-3.068-.745-3.705-1.43a4.196 4.196 0 01-.674-.97 3.259 3.259 0 01-.162-.383v.002l.001.002v.002l.001.001L10.5 11zM16 21.5c-2.236 0-3.323-.768-3.866-1.4a3.104 3.104 0 01-.543-.91 2.405 2.405 0 01-.102-.338v-.006.011s0 .002-.989.143a68.748 68.748 0 00-.99.144.23.23 0 000 .004l.002.007a1.565 1.565 0 00.012.071 4.387 4.387 0 00.197.676c.158.414.43.957.895 1.499.957 1.117 2.62 2.099 5.384 2.099v-2zM10.5 18H5v2h5.5v-2zM27 18h-5.5v2H27v-2zm-5.5 1a76.41 76.41 0 01-.99-.144v-.002l.001-.004a.1.1 0 010-.004v.006l-.014.06c-.014.06-.042.158-.088.279a3.104 3.104 0 01-.543.908c-.543.633-1.63 1.401-3.866 1.401v2c2.764 0 4.427-.982 5.384-2.1a5.101 5.101 0 00.894-1.497 4.36 4.36 0 00.207-.73.946.946 0 00.003-.018l.001-.008v-.003-.001s0-.002-.989-.143zm4.5-8v8h2v-8h-2zM6 19v-8H4v8h2zM8 6h16V4H8v2zm15.106-.553l3 6 1.788-.894-3-6-1.788.894zM26 11v3.5h2V11h-2zM7.106 4.553l-3 6 1.788.894 3-6-1.788-.894zM4 11v3h2v-3H4zm6.5 9h11v-2h-11v2z"
                    />{" "}
                  </g>
                </svg>

                <span>Cabinet</span>
              </li> */}
              {/* <li className="py-2 cursor-pointer flex flex-row items-center transition duration-300 gap-4 border-b border-gray-200 hover:border-blue-700">
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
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
                    <path
                      d="M12.0001 7.88989L10.9301 9.74989C10.6901 10.1599 10.8901 10.4999 11.3601 10.4999H12.6301C13.1101 10.4999 13.3001 10.8399 13.0601 11.2499L12.0001 13.1099"
                      stroke="#2b4daa"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />{" "}
                    <path
                      d="M8.30011 18.0399V16.8799C6.00011 15.4899 4.11011 12.7799 4.11011 9.89993C4.11011 4.94993 8.66011 1.06993 13.8001 2.18993C16.0601 2.68993 18.0401 4.18993 19.0701 6.25993C21.1601 10.4599 18.9601 14.9199 15.7301 16.8699V18.0299C15.7301 18.3199 15.8401 18.9899 14.7701 18.9899H9.26011C8.16011 18.9999 8.30011 18.5699 8.30011 18.0399Z"
                      stroke="#2b4daa"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />{" "}
                    <path
                      d="M8.5 22C10.79 21.35 13.21 21.35 15.5 22"
                      stroke="#2b4daa"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />{" "}
                  </g>
                </svg>

                <span>Lighting</span>
              </li> */}
              {/* <li className="py-2 cursor-pointer flex flex-row items-center transition duration-300 gap-4 border-b border-gray-200 hover:border-blue-700">
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 28 28"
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
                    <path
                      d="M8.00049 6.2475V7.99573H4.24829C3.00565 7.99573 1.99829 9.00309 1.99829 10.2457V21.7457C1.99829 22.9884 3.00565 23.9957 4.24829 23.9957H23.7518C24.9944 23.9957 26.0018 22.9884 26.0018 21.7457V10.2457C26.0018 9.00309 24.9944 7.99573 23.7518 7.99573H20.0018V6.2475C20.0018 5.00486 18.9945 3.9975 17.7518 3.9975H10.2505C9.00785 3.9975 8.00049 5.00486 8.00049 6.2475ZM10.2505 5.4975H17.7518C18.1661 5.4975 18.5018 5.83328 18.5018 6.2475V7.99573H9.50049V6.2475C9.50049 5.83328 9.83627 5.4975 10.2505 5.4975ZM4.24829 9.49573H23.7518C24.166 9.49573 24.5018 9.83152 24.5018 10.2457V14H20.5044V12.75C20.5044 12.3358 20.1686 12 19.7544 12C19.3402 12 19.0044 12.3358 19.0044 12.75V14H9.00439V12.75C9.00439 12.3358 8.66861 12 8.25439 12C7.84018 12 7.50439 12.3358 7.50439 12.75V14H3.49829V10.2457C3.49829 9.83151 3.83408 9.49573 4.24829 9.49573ZM19.0044 15.5V16.75C19.0044 17.1642 19.3402 17.5 19.7544 17.5C20.1686 17.5 20.5044 17.1642 20.5044 16.75V15.5H24.5018V21.7457C24.5018 22.1599 24.166 22.4957 23.7518 22.4957H4.24829C3.83408 22.4957 3.49829 22.1599 3.49829 21.7457V15.5H7.50439V16.75C7.50439 17.1642 7.84018 17.5 8.25439 17.5C8.66861 17.5 9.00439 17.1642 9.00439 16.75V15.5H19.0044Z"
                      fill="#2b4daa"
                    />{" "}
                  </g>
                </svg>

                <span>Appliances</span>
              </li> */}
              <Link
                href="/client/pages/product?category=FlooringTiles"
                className="py-2 cursor-pointer flex flex-row items-center transition duration-300 gap-4 border-b border-gray-200 hover:border-blue-700"
              >
                <li className="py-2 cursor-pointer flex flex-row items-center transition duration-300 gap-4 border-b border-gray-200 hover:border-blue-700">
                  <svg
                    fill="#2b4daa"
                    className="w-6 h-6"
                    version="1.1"
                    id="Layer_1"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlnsXlink="http://www.w3.org/1999/xlink"
                    viewBox="0 0 512 512"
                    xmlSpace="preserve"
                  >
                    <g id="SVGRepo_bgCarrier" strokeWidth={0} />
                    <g
                      id="SVGRepo_tracerCarrier"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <g id="SVGRepo_iconCarrier">
                      {" "}
                      <g>
                        {" "}
                        <g>
                          {" "}
                          <path d="M491.841,156.427c-19.471-45.946-51.936-85.013-92.786-112.637C358.217,16.166,308.893-0.007,256,0 c-35.254-0.002-68.946,7.18-99.571,20.158C110.484,39.63,71.416,72.093,43.791,112.943C16.167,153.779-0.007,203.104,0,256 c-0.002,35.255,7.181,68.948,20.159,99.573c19.471,45.946,51.937,85.013,92.786,112.637C153.783,495.834,203.107,512.007,256,512 c35.253,0.002,68.946-7.18,99.571-20.158c45.945-19.471,85.013-51.935,112.638-92.785C495.834,358.22,512.007,308.894,512,256 C512.002,220.744,504.819,187.052,491.841,156.427z M460.413,342.257c-16.851,39.781-45.045,73.724-80.476,97.677 c-35.443,23.953-78.02,37.926-123.936,37.933c-30.619-0.002-59.729-6.218-86.255-17.454 c-39.781-16.85-73.724-45.044-97.677-80.475C48.114,344.495,34.14,301.917,34.133,256c0.002-30.62,6.219-59.731,17.454-86.257 c16.851-39.781,45.045-73.724,80.476-97.677C167.506,48.112,210.084,34.139,256,34.132c30.619,0.002,59.729,6.218,86.255,17.454 c39.781,16.85,73.724,45.044,97.677,80.475c23.953,35.443,37.927,78.02,37.934,123.939 C477.864,286.62,471.648,315.731,460.413,342.257z" />{" "}
                        </g>{" "}
                      </g>{" "}
                      <g>
                        {" "}
                        <g>
                          {" "}
                          <path d="M406.292,200.337c0.001-9.224-7.476-16.7-16.698-16.7c-3.256,0-6.553,0.997-9.263,2.804 c-17.432,11.619-37.463,17.416-57.535,17.42c-20.07-0.003-40.103-5.801-57.534-17.42c-0.003-0.002-0.008-0.004-0.012-0.007 c-23.015-15.342-49.551-23.026-76.049-23.022c-26.502-0.003-53.042,7.682-76.061,23.029l0.001,0.002 c-4.483,2.995-7.437,8.097-7.437,13.893c0,9.222,7.477,16.699,16.699,16.699c3.256,0,6.554-0.999,9.264-2.805 c17.431-11.619,37.463-17.416,57.533-17.42c20.07,0.003,40.103,5.801,57.534,17.42c23.018,15.347,49.558,23.033,76.06,23.029 c26.502,0.003,53.042-7.683,76.06-23.029l-0.001-0.001C403.338,211.235,406.292,206.133,406.292,200.337z" />{" "}
                        </g>{" "}
                      </g>{" "}
                      <g>
                        {" "}
                        <g>
                          {" "}
                          <path d="M406.292,300.718c0.001-9.225-7.476-16.7-16.698-16.7c-3.256,0-6.553,0.997-9.263,2.804 c-17.432,11.619-37.463,17.416-57.535,17.42c-20.07-0.003-40.103-5.801-57.534-17.42c-0.003-0.002-0.008-0.004-0.012-0.007 c-23.015-15.342-49.551-23.026-76.049-23.022c-26.502-0.003-53.042,7.683-76.06,23.029l0.001,0.002 c-4.483,2.995-7.438,8.097-7.438,13.893c0,9.222,7.477,16.699,16.699,16.699c3.256,0,6.553-0.999,9.264-2.804 c17.432-11.619,37.463-17.417,57.533-17.421c20.07,0.003,40.103,5.801,57.534,17.42c23.018,15.347,49.558,23.033,76.06,23.029 c26.502,0.003,53.042-7.683,76.06-23.029l-0.001-0.001C403.338,311.616,406.292,306.514,406.292,300.718z" />{" "}
                        </g>{" "}
                      </g>{" "}
                    </g>
                  </svg>

                  <span>Flooring & Tiles</span>
                </li>
              </Link>
              <Link
                href="/client/pages/product?category=Fixtures"
                className="py-2 cursor-pointer flex flex-row items-center transition duration-300 gap-4 border-b border-gray-200 hover:border-blue-700"
              >
                <li className="py-2 cursor-pointer flex flex-row items-center transition duration-300 gap-4 border-b border-gray-200 hover:border-blue-700">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 32 32"
                    version="1.1"
                    xmlns="http://www.w3.org/2000/svg"
                    xmlnsXlink="http://www.w3.org/1999/xlink"
                    fill="#000000"
                  >
                    <g id="SVGRepo_bgCarrier" strokeWidth={0} />
                    <g
                      id="SVGRepo_tracerCarrier"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <g id="SVGRepo_iconCarrier">
                      {" "}
                      <g id="icomoon-ignore"> </g>{" "}
                      <path
                        d="M29.532 25.76l-5.655-5.655 0.754-0.754-0.754-0.754-2.261 2.261-3.771-3.77 4.53-4.532c0.603 0.215 1.234 0.324 1.882 0.324 1.493 0 2.897-0.582 3.954-1.637 1.63-1.631 2.092-4.054 1.178-6.174l-0.311-0.722-2.43 2.43-1.956 0.027 0.026-1.866 2.477-2.477-0.72-0.312c-0.706-0.306-1.457-0.461-2.229-0.461-1.494 0-2.897 0.582-3.952 1.637-1.546 1.545-2.043 3.802-1.311 5.84l-4.529 4.529-6.409-6.408 0.754-0.754-4.145-4.146-2.264 2.261 4.147 4.147 0.753-0.754 6.409 6.408-4.529 4.529c-0.605-0.217-1.239-0.326-1.888-0.326-1.493 0-2.897 0.582-3.953 1.637-1.633 1.632-2.095 4.059-1.176 6.181l0.312 0.72 2.477-2.477 1.865-0.025-0.027 1.956-2.43 2.43 0.722 0.311c0.704 0.303 1.452 0.458 2.221 0.458 1.494 0 2.897-0.581 3.952-1.636 1.544-1.544 2.041-3.799 1.314-5.833l4.532-4.532 3.771 3.769-2.263 2.263 0.754 0.754 0.754-0.754 5.654 5.654c0.503 0.504 1.174 0.781 1.885 0.781s1.381-0.277 1.885-0.781c1.039-1.039 1.039-2.73-0-3.769zM3.899 4.648l0.754-0.753 2.638 2.638-0.754 0.754-2.639-2.639zM11.448 22.456c0.739 1.716 0.364 3.679-0.955 4.999-0.854 0.854-1.989 1.324-3.198 1.324-0.347 0-0.689-0.039-1.021-0.116l1.569-1.569 0.047-3.485-3.394 0.046-1.619 1.619c-0.356-1.51 0.081-3.103 1.208-4.229 0.854-0.854 1.99-1.325 3.199-1.325 0.626 0 1.233 0.125 1.806 0.373l0.333 0.144 10.819-10.819-0.144-0.333c-0.744-1.719-0.37-3.682 0.952-5.004 0.854-0.854 1.99-1.325 3.198-1.325 0.35 0 0.695 0.040 1.030 0.117l-1.618 1.618-0.047 3.394 3.485-0.047 1.57-1.57c0.352 1.507-0.086 3.097-1.209 4.221-0.855 0.854-1.991 1.325-3.2 1.325-0.624 0-1.23-0.125-1.801-0.371l-0.332-0.143-10.821 10.823 0.143 0.332zM28.779 28.775c-0.302 0.302-0.704 0.469-1.131 0.469s-0.829-0.167-1.131-0.469l-5.654-5.654 2.262-2.262 5.655 5.655c0.624 0.624 0.624 1.638 0.001 2.261z"
                        fill="#2b4daa"
                      >
                        {" "}
                      </path>{" "}
                    </g>
                  </svg>

                  <span>Fixtures</span>
                </li>
              </Link>
              <Link
                href="/client/pages/product?category=Accessories"
                className="py-2 cursor-pointer flex flex-row items-center transition duration-300 gap-4 border-b border-gray-200 hover:border-blue-700"
              >
                <li className="py-2 cursor-pointer flex flex-row items-center transition duration-300 gap-4 border-b border-gray-200 hover:border-blue-700">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#2b4daa"
                  >
                    <g id="SVGRepo_bgCarrier" strokeWidth={0} />
                    <g
                      id="SVGRepo_tracerCarrier"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <g id="SVGRepo_iconCarrier">
                      <path d="M18.91,11.09A7.84,7.84,0,0,0,22,12v2A9.37,9.37,0,0,1,18.17,13l-.08,0A7.84,7.84,0,0,0,15,12a6.15,6.15,0,0,0-2.8.89l-.06,0A8.54,8.54,0,0,1,9,14V12a7.59,7.59,0,0,0,2.3-.86l.06,0A7.86,7.86,0,0,1,15,10a9.37,9.37,0,0,1,3.83,1.05Zm-.08,4A9.37,9.37,0,0,0,15,14a7.86,7.86,0,0,0-3.64,1.08l-.06,0A7.59,7.59,0,0,1,9,16v2a8.54,8.54,0,0,0,3.14-1.06l.06,0A6.15,6.15,0,0,1,15,16a7.84,7.84,0,0,1,3.09.91l.08,0A9.53,9.53,0,0,0,22,18V16a7.84,7.84,0,0,1-3.09-.91ZM19,7.13V4a2,2,0,0,0-2-2H7A2,2,0,0,0,5,4V7.17A9,9,0,0,0,2,6.5v2a8.26,8.26,0,0,1,2.63.66l.1,0L5,9.28v1.89a9,9,0,0,0-3-.67v2a8.26,8.26,0,0,1,2.63.66l.1,0,.27.09v1.89a9,9,0,0,0-3-.67v2a8.26,8.26,0,0,1,2.63.66l.1,0,.27.09V20a2,2,0,0,0,2,2H17a2,2,0,0,0,2-2v-.69L18.17,19l-.08,0c-.38-.17-.74-.33-1.09-.46V20H7V4H17V6.33A6.81,6.81,0,0,0,15,6a7.86,7.86,0,0,0-3.64,1.08l-.06,0A7.59,7.59,0,0,1,9,8v2a8.54,8.54,0,0,0,3.14-1.06l.06,0A6.15,6.15,0,0,1,15,8a7.84,7.84,0,0,1,3.09.91l.08,0A9.53,9.53,0,0,0,22,10V8A7.63,7.63,0,0,1,19,7.13Z" />
                      <rect width={24} height={24} fill="none" />
                    </g>
                  </svg>

                  <span>Accessories</span>
                </li>
              </Link>
              {/* <li className="py-2 cursor-pointer flex flex-row items-center transition duration-300 gap-4 border-b border-gray-200 hover:border-blue-700">
                <svg
                  className="w-6 h-6"
                  viewBox="0 -0.5 25 25"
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
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M18.867 15.8321L18.873 10.0391L14.75 5.92908C13.5057 4.69031 11.4942 4.69031 10.25 5.92908L6.13599 10.0291V15.8291C6.1393 17.5833 7.56377 19.0028 9.31799 19.0001H15.685C17.438 19.0029 18.862 17.5851 18.867 15.8321Z"
                      stroke="#2b4daa"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />{" "}
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M14 11.365C13.9846 12.1896 13.3064 12.8471 12.4817 12.8369C11.657 12.8267 10.9952 12.1526 11.0003 11.3279C11.0053 10.5031 11.6752 9.83718 12.5 9.83704C12.9015 9.84073 13.2852 10.0038 13.5665 10.2904C13.8478 10.5769 14.0037 10.9635 14 11.365V11.365Z"
                      stroke="#2b4daa"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />{" "}
                    <path
                      d="M19.63 5.76314C19.6306 5.34892 19.2953 5.01267 18.8811 5.01209C18.4668 5.0115 18.1306 5.34682 18.13 5.76103L19.63 5.76314ZM18.874 10.0391L18.124 10.038C18.1237 10.2377 18.2031 10.4293 18.3445 10.5702L18.874 10.0391ZM19.9705 12.1912C20.2638 12.4837 20.7387 12.4829 21.0311 12.1896C21.3236 11.8963 21.3229 11.4214 21.0295 11.1289L19.9705 12.1912ZM6.66552 10.5602C6.95886 10.2678 6.95959 9.79291 6.66714 9.49957C6.3747 9.20623 5.89982 9.2055 5.60648 9.49794L6.66552 10.5602ZM3.97048 11.1289C3.67714 11.4214 3.67641 11.8963 3.96886 12.1896C4.2613 12.4829 4.73618 12.4837 5.02952 12.1912L3.97048 11.1289ZM10.5 15.1971C10.0858 15.1971 9.75 15.5329 9.75 15.9471C9.75 16.3613 10.0858 16.6971 10.5 16.6971V15.1971ZM14.5 16.6971C14.9142 16.6971 15.25 16.3613 15.25 15.9471C15.25 15.5329 14.9142 15.1971 14.5 15.1971V16.6971ZM18.13 5.76103L18.124 10.038L19.624 10.0401L19.63 5.76314L18.13 5.76103ZM18.3445 10.5702L19.9705 12.1912L21.0295 11.1289L19.4035 9.50794L18.3445 10.5702ZM5.60648 9.49794L3.97048 11.1289L5.02952 12.1912L6.66552 10.5602L5.60648 9.49794ZM10.5 16.6971H14.5V15.1971H10.5V16.6971Z"
                      fill="#2b4daa"
                    />{" "}
                  </g>
                </svg>

                <span>Home Decor</span>
              </li> */}
            </ul>
            <Filter
              mark={mark}
              setMark={setMark}
              stock={stock}
              setStock={setStock}
              maxPrice={maxPrice}
              MarkList={markList}
              minPrice={minPrice}
              setMaxPrice={setMaxPrice}
              setMinPrice={setMinPrice}
            />
            <div className="row-span-1 sm:col-span-2 sm:row-span-2 overflow-hidden">
              <div className="hidden sm:block w-full h-full relative contain-image overflow-hidden">
                <img
                  src="/images/intro/img2.jpg"
                  alt=""
                  className="w-full h-full object-cover img-scale"
                />
                <div className="absolute top-0 left-0  w-full h-full  z-10 flex flex-col gap-4 bg-black/20 p-8 description">
                  <p className="text-white text-xl">
                    Enjoy sensational discounts of up to 50% this month only!
                  </p>
                  <p className="text-white text-sm">
                    Lorem ipsum dolor sit amet consectetur adipiscing elit dolor
                  </p>
                  <div>
                    <button className="text-[#2b4daa] font-[500] bg-secondary text-sm px-4 py-2 rounded shadow transition duration-500 uppercase hover:bg-[#2b4daa] hover:text-white figtree">
                      shop now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="rounded-lg col-span-1 lg:col-span-5 space-y-8 ">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 ">
              <div className="space-y-4 overflow-hidden max-h-[275px]">
                <div className="h-full w-full flex flex-col items-center justify-center relative contain-image">
                  <img
                    src="/images/intro/img3.jpg"
                    className="h-full w-full  img-move"
                    alt=""
                  />
                  <div className="absolute top-0 left-0  w-full h-full  z-10 flex flex-col  justify-center gap-4 bg-black/20 p-8 description">
                    <p className="text-white text-xl w-1/2">
                      Elevate your bathing experience
                    </p>
                    <div>
                      <button className="text-[#2b4daa] font-[500] bg-secondary text-[13px] px-4  py-2 rounded shadow transition duration-500 uppercase hover:bg-[#2b4daa] hover:text-white figtree">
                        shop now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              <div className="  space-y-4 overflow-hidden max-h-[275px]">
                <div className="h-full w-full flex flex-col items-center justify-center relative contain-image py-4">
                  <img
                    src="/images/intro/img4.jpg"
                    className="h-full w-full  img-move"
                    alt=""
                  />
                  <div className="absolute top-0 left-0  w-full h-full  z-10 flex flex-col  justify-center gap-4 bg-black/20 p-8 description">
                    <p className="text-white text-xl w-1/2">
                      Elevate your bathing experience
                    </p>
                    <div>
                      <button className="text-[#2b4daa] font-[500] bg-secondary text-[13px] px-4  py-2 rounded shadow transition duration-500 uppercase hover:bg-[#2b4daa] hover:text-white figtree">
                        shop now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-row justify-between">
              <p className="text-gray-500 text-lg">
                Showing {products.length} of 9 results
              </p>
              <div className="flex items-center space-x-4 ms-auto relative">
                <button
                  id="sortDropdownButton1"
                  onClick={() => setIsOpen(!isOpen)}
                  data-dropdown-toggle="dropdownSort1"
                  type="button"
                  className="flex w-full items-center justify-center rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-900 hover:bg-gray-100 hover:text-primary-700 focus:z-10 focus:outline-none focus:ring-4 focus:ring-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white dark:focus:ring-gray-700 sm:w-auto"
                >
                  <svg
                    className="-ms-0.5 me-2 h-4 w-4"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M7 4v16M7 4l3 3M7 4 4 7m9-3h6l-6 6h6m-6.5 10 3.5-7 3.5 7M14 18h4"
                    />
                  </svg>
                  Sort
                  <svg
                    className="-me-0.5 ms-2 h-4 w-4"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="m19 9-7 7-7-7"
                    />
                  </svg>
                </button>
                <div
                  onMouseLeave={() => setIsOpen(false)}
                  id="dropdownSort1"
                  className={`origin-top-left absolute w-40 right-0 mt-2 top-full z-50 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 transition ease-out duration-300 ${
                    isOpen
                      ? " transform block opacity-100 "
                      : "transform hidden opacity-0 "
                  }`}
                  data-popper-placement="bottom"
                >
                  <ul
                    className="p-2 text-left text-sm font-medium text-gray-500 dark:text-gray-400"
                    aria-labelledby="sortDropdownButton"
                  >
                    <li>
                      <button
                        onClick={() => handleSortChange("createdAt", "desc")}
                        className="group inline-flex w-full items-center rounded-md px-3 py-2 text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-600 dark:hover:text-white"
                      >
                        Newest
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => handleSortChange("price", "asc")}
                        className="group inline-flex w-full items-center rounded-md px-3 py-2 text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-600 dark:hover:text-white"
                      >
                        Increasing price
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => handleSortChange("price", "desc")}
                        className="group inline-flex w-full items-center rounded-md px-3 py-2 text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-600 dark:hover:text-white"
                      >
                        Decreasing price
                      </button>
                    </li>
                    <li>
                      <button
                        onClick={() => setDiscounts(true)}
                        className="group inline-flex w-full items-center rounded-md px-3 py-2 text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-600 dark:hover:text-white"
                      >
                        Discount %
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mb-4 grid gap-4 grid-cols-1 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 ">
              {products.length > 0 ? (
                products.map((product) => (
                  <ProductItem
                    key={product._id}
                    product={product}
                    handleDelete={handleDelete}
                    onClick={() =>
                      router.push(`/client/pages/product/${product._id}`)
                    }
                  />
                ))
              ) : (
                <div className="text-center w-full flex justify-center items-center col-span-1 sm:col-span-4 h-96">
                  <p className="text-3xl text-gray-400 ">No products found</p>
                </div>
              )}
              {isLoading &&
                Array.from({ length: 8 }).map((_, index) => (
                  <ProductSkeleton key={index} />
                ))}
            </div>
            <Pagination page={page} totalPages={totalPages} setPage={setPage} />
          </div>
        </div>
      </div>
    </div>
  );
}
