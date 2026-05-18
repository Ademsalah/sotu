"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Image from "next/image";
import toast from "react-hot-toast";
import ProductItem from "@/app/client/components/ProductItem/ProductItem";
import ProductSkeleton from "@/app/client/components/ProductItem/ProductSkeleton";
import { useAppDispatch } from "@/lib/hooks";
import { addItem } from "@/lib/features/cart/cartReducer";
import { createWishlist } from "@/utils/wishlistService";
import { useAppSelector } from "@/lib/hooks";
import Loading from "@/app/loading";

export default function Product({ params }) {
  const [product, setProduct] = useState(null);
  const [tabs, setTabs] = useState(1);
  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const isAuth = useAppSelector((state) => state.auth.token);

  useEffect(() => {
    if (params.id) {
      setLoading(true);
      const fetchProduct = async () => {
        try {
          const response = await axios.get(
            `http://localhost:8000/api/products/${params.id}`
          );
          setProduct(response.data.data);
          setCategory(response.data.data.category);
          setLoading(false);
        } catch (error) {
          console.error("Error fetching product:", error);
          setLoading(false);
        }
      };

      fetchProduct();
    }
  }, [params.id]);

  useEffect(() => {
    if (!category) return;
    const fetchProducts = async () => {
      try {
        const res = await axios.get(
          `http://soturasc.onrender.com/api/products?category=${product.category}&limit=4&discount=true`
        );

        setProducts(res.data.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchProducts();
  }, [category]);
  function handleAddToWishlist() {
    if (isAuth) {
      createWishlist(product._id, user._id).then((data) => {
        toast.success("added to wishlist successfully");
      });
    } else {
      toast.error("please login first");
    }
  }

  function handleAddToCart() {
    dispatch(addItem({ ...product, quantity }));
    toast.success("added to cart successfully");
  }
  if (loading) return <Loading />;
  if (!product) return <ProductSkeleton />;
  return (
    <div className="w-full sm:max-w-screen-xl mx-auto lg:py-16 p-4 space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 ">
        <div className="flex flex-col items-center lg:flex-row gap-4">
          <div className="p-2 lg:p-4  ">
            <Image
              src={product.image}
              alt="product-image-1"
              width={600}
              height={600}
              className="object-contain h-48 sm:w-[600px] lg:h-[500px]"
            />
          </div>
          <div className="gap-4 grid grid-cols-2 lg:grid-cols-1 ">
            {product.image1 && (
              <div className="flex justify-center  items-center p-4">
                <Image
                  src={product.image1}
                  alt="product-image-2"
                  width={160}
                  height={180}
                  className="w-auto lg:w-[170px]  object-contain h-auto"
                />
              </div>
            )}
            {product.image2 && (
              <div className="flex justify-center  items-center p-4">
                <Image
                  src={product.image2}
                  alt="product-image-3"
                  width={160}
                  height={180}
                  className="w-auto lg:w-[170px] object-contain h-auto"
                />
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-4 ">
          <p className="uppercase text-2xl font-bold text-elpsis">
            {product.name}
          </p>

          <div className="col-span-4">
            {product.stock > 0 ? (
              <p className="text-md font-bold text-green-400">In Stock</p>
            ) : (
              <p className="text-md font-bold text-red-400">Out of Stock</p>
            )}
          </div>
          <div className="flex flex-row justify-between items-center">
            <div className="flex flex-row gap-4">
              <p
                className={`text-2xl  text-elpsis ${
                  product.discount > 0 && "line-through text-gray-400"
                }`}>
                {product.price} TND
              </p>
              <p className="text-2xl  text-elpsis underline">
                {product.price} TND
              </p>
            </div>

            <button
              className="border border-gray-300 p-2 text-sm rounded-md cursor-pointer flex flex-row items-center gap-2 hover:bg-gray-300 hover:text-white"
              onClick={handleAddToWishlist}>
              <svg
                className="w-4 h-4 text-white"
                viewBox="0 0 22 20"
                fill="currentcolor"
                xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M6 1C3.239 1 1 3.216 1 5.95C1 8.157 1.875 13.395 10.488 18.69C10.6423 18.7839 10.8194 18.8335 11 18.8335C11.1806 18.8335 11.3577 18.7839 11.512 18.69C20.125 13.395 21 8.157 21 5.95C21 3.216 18.761 1 16 1C13.239 1 11 4 11 4C11 4 8.761 1 6 1Z"
                  stroke="gray"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <span className="hidden sm:block">Add to favorites</span>
            </button>
          </div>
          <div className="sm:col-span-6 text-elpsis overflow-hidden h-fit text-sm text-gray-500 my-4">
            {product.description}
          </div>

          <div className="border-t border-gray-300 py-4">
            <div className="flex flex-row justify-start gap-4">
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="bg-gray-100 w-16 shadow appearance-none h-full text-[#2b4daa] text-center px-2 py-2"
                placeholder="1"
              />

              <div>
                <button
                  className="text-[#2b4daa] font-[500] figtree bg-secondary capitalize text-sm px-4 py-2 rounded shadow transition duration-500 uppercase hover:bg-[#2b4daa] hover:text-white flex flex-row items-center gap-2"
                  onClick={() => dispatch(addItem(product))}>
                  <svg
                    className="m-auto sm:-ms-1 sm:me-2 z-10  h-5 w-5"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    width={24}
                    height={24}
                    fill="none"
                    viewBox="0 0 24 24">
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4h1.5L8 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm.75-3H7.5M11 7H6.312M17 4v6m-3-3h6"
                    />
                  </svg>
                  <span className="relative z-10" onClick={handleAddToCart}>
                    Add to cart
                  </span>
                </button>
              </div>
            </div>
          </div>
          <div className="border border-gray-200 p-4 space-y-4">
            <div className="flex flex-row items-center justify-start gap-4">
              <svg
                fill="#2b4daa"
                className="w-6 h-6"
                viewBox="0 0 256 256"
                id="Flat"
                xmlns="http://www.w3.org/2000/svg">
                <g id="SVGRepo_bgCarrier" strokeWidth={0} />
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <path d="M235.98437,95.69226c-.00439-.17346-.01416-.34619-.02612-.51965q-.02893-.423-.08691-.83716c-.021-.14868-.04151-.29663-.06812-.44495-.05761-.32483-.13086-.64343-.21411-.95862-.02-.07568-.02954-.15283-.051-.22827l-.07691-.269-.00122-.004L221.19629,42.50537A20.08558,20.08558,0,0,0,201.96582,28H54.03418A20.08544,20.08544,0,0,0,34.80371,42.50586L20.53992,92.43054l-.0011.004-.07691.269c-.02148.07544-.031.15259-.051.22827-.08325.31519-.1565.63379-.21423.95862-.02649.14832-.047.29627-.068.44495q-.05767.41455-.08691.83716c-.012.17346-.02173.34619-.02613.51965C20.01294,95.79553,20,95.89612,20,96v16a43.9292,43.9292,0,0,0,16,33.91577V208a20.0226,20.0226,0,0,0,20,20H200a20.0226,20.0226,0,0,0,20-20V145.91577A43.9292,43.9292,0,0,0,236,112V96C236,95.89612,235.98706,95.79553,235.98437,95.69226ZM212,112a19.98915,19.98915,0,0,1-9.04492,16.71313,11.97124,11.97124,0,0,0-1.877,1.08521A19.96427,19.96427,0,0,1,172,112v-4h40ZM54.92749,129.801a11.96308,11.96308,0,0,0-1.89429-1.095A19.98952,19.98952,0,0,1,44,112v-4H84v4a19.964,19.964,0,0,1-29.07251,17.801ZM108,108h40v4a20,20,0,0,1-40,0ZM57.05078,52H198.94922l9.14258,32H47.9082ZM196,204H60V155.80994c1.31836.1195,2.65088.19006,4,.19006a43.87253,43.87253,0,0,0,32-13.84766,43.89759,43.89759,0,0,0,64,0A43.87253,43.87253,0,0,0,192,156c1.34912,0,2.68164-.07056,4-.19006Z" />{" "}
                </g>
              </svg>
              <p className="text-md text-gray-700 font-normal">
                Pickup: Available today at store
              </p>
            </div>
            <div className="flex flex-row items-center justify-start gap-4">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg">
                <g id="SVGRepo_bgCarrier" strokeWidth={0} />
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <path
                    d="M9 12L11 14L15 9.99999M20 12C20 16.4611 14.54 19.6937 12.6414 20.683C12.4361 20.79 12.3334 20.8435 12.191 20.8712C12.08 20.8928 11.92 20.8928 11.809 20.8712C11.6666 20.8435 11.5639 20.79 11.3586 20.683C9.45996 19.6937 4 16.4611 4 12V8.21759C4 7.41808 4 7.01833 4.13076 6.6747C4.24627 6.37113 4.43398 6.10027 4.67766 5.88552C4.9535 5.64243 5.3278 5.50207 6.0764 5.22134L11.4382 3.21067C11.6461 3.13271 11.75 3.09373 11.857 3.07827C11.9518 3.06457 12.0482 3.06457 12.143 3.07827C12.25 3.09373 12.3539 3.13271 12.5618 3.21067L17.9236 5.22134C18.6722 5.50207 19.0465 5.64243 19.3223 5.88552C19.566 6.10027 19.7537 6.37113 19.8692 6.6747C20 7.01833 20 7.41808 20 8.21759V12Z"
                    stroke="#2b4daa"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />{" "}
                </g>
              </svg>

              <p className="text-md text-gray-700 font-normal">
                1 Year Local Official Distributor Warranty
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="col-span-2">
        <div className="flex flex-row items-center justify-start  border-b border-gray-100  mb-4">
          <button
            className={`bg-gray-100 uppercase rounded-tl-lg  text-prim font-semibold transition duration-300 py-3 px-8 hover:bg-[#2b4daa] hover:text-white   ${
              tabs === 1 && "bg-secondary text-prim shadow"
            }`}
            onClick={() => setTabs(1)}>
            description
          </button>
          <button
            className={`bg-gray-100 uppercase  text-prim font-semibold transition duration-300 py-3 px-8 hover:bg-[#2b4daa] hover:text-white  ${
              tabs === 2 && "bg-secondary text-prim shadow"
            } `}
            onClick={() => setTabs(2)}>
            Additional information
          </button>
          <button
            className={`bg-gray-100 uppercase  text-prim font-semibold transition duration-300 py-3 px-8 hover:bg-[#2b4daa] hover:text-white  rounded-tr-lg  ${
              tabs === 3 && "bg-secondary text-prim shadow"
            }`}
            onClick={() => setTabs(3)}>
            {" "}
            Reviews (0)
          </button>
        </div>
        {tabs === 1 && (
          <div className="flex flex-col items-start justify-start gap-4 p-4 ">
            <p className="text-3xl text-gray-700 font-semibold capitalize">
              Description
            </p>
            <p className="text-md text-gray-700 font-normal">
              {product.description}
            </p>
          </div>
        )}
        {tabs === 2 && (
          <div className="flex flex-col items-start justify-start gap-4 p-4 ">
            <p className="text-3xl text-gray-700 font-semibold capitalize">
              Additional information
            </p>
            {product.additionalInfo.length === 0 && (
              <div className="flex flex-col items-center justify-center gap-4 p-4 h-64 w-full">
                <p className="text-3xl text-gray-500 font-semibold capitalize">
                  No information
                </p>
              </div>
            )}
            <table className="table-auto w-full border border-gray-200 bg-gray-50">
              <tbody>
                {product.additionalInfo.map((info, index) => (
                  <tr className="border-b" key={index}>
                    <td className="text-md text-gray-700 font-bold p-2">
                      {info.key}
                    </td>
                    <td className="text-md text-gray-700 font-normal p-2 border-l capitalize">
                      {info.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {tabs === 3 && (
          <div className="col-span-2 space-y-8 p-4 my-8">
            <p className="text-3xl text-gray-700 font-semibold capitalize">
              Reviews
            </p>
            <div className="flex  justify-center items-center text-center h-64 col-span-4">
              <p className="text-3xl text-gray-500 font-semibold">No reviews</p>
            </div>
          </div>
        )}
      </div>
      <div className="col-span-2 space-y-8 p-4 my-8">
        <p className="text-3xl text-gray-700 font-semibold">Related Products</p>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          {products.length > 0
            ? products.map((product) => (
                <ProductItem key={product._id} product={product} />
              ))
            : Array.from({ length: 4 }).map((_, index) => (
                <ProductSkeleton key={index} />
              ))}
          {products.length === 0 && (
            <div className="flex  justify-center items-center text-center h-64 col-span-4">
              <p className="text-3xl text-gray-500 font-semibold">
                No products Founds
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
