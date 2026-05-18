"use client";
import React, { useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
export default function WhoWeAre() {
  const [videoShow, setVideoShow] = useState(false);
  const { ref, inView } = useInView({
    triggerOnce: true, // Animate only once
    threshold: 0.2, // 10% of the element visible
  });
  return (
    <div className="grid grid-cols-1 sm:grid-cols-7 gap-8 max-w-screen-xl m-auto my-24 ">
      <div
        className={`flex flex-col gap-6 col-span-3 pe-0 sm:pe-8 ${
          inView ? "fade-in-left" : ""
        } `}
        ref={ref}>
        <p className="font-bold text-prim text-lg">Who We Are</p>
        <p className="text-4xl font-semibold">
          Your source of the best bathroom & kitchen appliance.
        </p>
        <p className="text-gray-500">
          Ligula vulputate a torquent scelerisque taciti maximus pulvinar class
          curae platea. Eget netus nascetur et justo pharetra potenti elit orci
          sit adipiscing.
        </p>
        <div className="flex  flex-col sm:flex-row  items-center gap-4">
          <svg
            fill="#2b4daa"
            className="w-16 h-16"
            viewBox="0 -1.05 48.095 48.095"
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
            data-name="Слой 1">
            <g id="SVGRepo_bgCarrier" strokeWidth={0} />
            <g
              id="SVGRepo_tracerCarrier"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g id="SVGRepo_iconCarrier">
              <path d="M9 0 A 1.0001 1.0001 0 0 0 8 1L8 4.484375L1.4179688 9.1855469 A 1.0001 1.0001 0 0 0 1 10L1 14 A 1.0001 1.0001 0 0 0 2 15L24 15 A 1.0001 1.0001 0 0 0 25 14L25 10 A 1.0001 1.0001 0 0 0 24.582031 9.1855469L18 4.4863281L18 1 A 1.0001 1.0001 0 0 0 17 0L9 0 z M 10 2L16 2L16 5 A 1.0001 1.0001 0 0 0 16.417969 5.8144531L23 10.513672L23 13L3 13L3 10.513672L9.5820312 5.8144531 A 1.0001 1.0001 0 0 0 10 5L10 2 z M 5.5 21C4.8457598 21 4.2978026 21.418077 4.0917969 22L1 22 A 1.0001 1.0001 0 0 0 0 23L0 45 A 1.0001 1.0001 0 0 0 1 46L47.095703 46 A 1.0001 1.0001 0 0 0 48.095703 45L48.095703 23 A 1.0001 1.0001 0 0 0 47.095703 22L21.908203 22C21.702197 21.418077 21.15424 21 20.5 21L5.5 21 z M 2 24L5.5 24L20.5 24L24.095703 24L24.095703 44L2 44L2 24 z M 26.095703 24L46.095703 24L46.095703 30L26.095703 30L26.095703 24 z M 5 26 A 1.0001 1.0001 0 0 0 4 27L4 41 A 1.0001 1.0001 0 0 0 5 42L21 42 A 1.0001 1.0001 0 0 0 22 41L22 27 A 1.0001 1.0001 0 0 0 21 26L5 26 z M 30 26 A 1.0001 1.0001 0 1 0 30 28L42 28 A 1.0001 1.0001 0 1 0 42 26L30 26 z M 6 28L20 28L20 40L6 40L6 28 z M 26.095703 32L46.095703 32L46.095703 44L26.095703 44L26.095703 32 z M 29.984375 34.986328 A 1.0001 1.0001 0 0 0 29 36L29 41 A 1.0001 1.0001 0 1 0 31 41L31 36 A 1.0001 1.0001 0 0 0 29.984375 34.986328 z" />
            </g>
          </svg>

          <div>
            <p className="text-gray-800 font-semibold text-lg">Kitchen Store</p>
            <p className="text-gray-600 font-normal">
              Placerat vivamus lacus orci ex consectetuer cursus ultrices
              pretium dis
            </p>
          </div>
        </div>
        <div className="flex  flex-col sm:flex-row  items-center gap-4 border-b border-gray-200 pb-4">
          <svg
            fill="#2b4daa"
            className="h-16 w-16"
            viewBox="0 0 50 50"
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink">
            <g id="SVGRepo_bgCarrier" strokeWidth={0} />
            <g
              id="SVGRepo_tracerCarrier"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g id="SVGRepo_iconCarrier">
              <path d="M23 5C15.28125 5 9 11.28125 9 19L9 29.992188C5.679688 29.484375 3.1875 29.015625 3.1875 29.015625C3.121094 29.003906 3.054688 29 2.988281 29C2.699219 29.003906 2.425781 29.132813 2.238281 29.351563C2.050781 29.574219 1.96875 29.863281 2.011719 30.152344C2.011719 30.152344 2.515625 33.515625 4.203125 37.15625C5.894531 40.796875 8.835938 44.859375 13.78125 45.972656C13.851563 45.992188 13.925781 46 14 46L36 46C36.074219 46 36.148438 45.992188 36.21875 45.972656C41.164063 44.859375 44.105469 40.796875 45.796875 37.15625C47.484375 33.515625 47.988281 30.152344 47.988281 30.152344C48.035156 29.832031 47.929688 29.507813 47.695313 29.28125C47.464844 29.058594 47.136719 28.957031 46.820313 29.015625C46.820313 29.015625 41.746094 29.945313 36.453125 30.609375C34.304688 30.878906 32.523438 32.210938 31.441406 34C30.359375 35.796875 27.59375 37 25 37C22.410156 37 19.652344 35.804688 18.5625 34.015625C17.484375 32.242188 15.71875 30.890625 13.566406 30.625C12.679688 30.519531 11.84375 30.394531 11 30.277344L11 19C11 13.621094 14.519531 9.085938 19.386719 7.554688C18.464844 8.777344 18 10.332031 18 12C18 12.550781 18.449219 13 19 13L31 13C31.550781 13 32 12.550781 32 12C32 10.117188 31.390625 8.351563 30.175781 7.0625C28.980469 5.789063 27.210938 5.027344 25.09375 5.003906C25.0625 5 25.03125 5 25 5 Z M 25 7C26.703125 7 27.898438 7.558594 28.71875 8.429688C29.335938 9.085938 29.667969 9.996094 29.832031 11L20.164063 11C20.328125 9.976563 20.660156 9.0625 21.277344 8.410156C22.09375 7.546875 23.289063 7 25 7 Z M 20.984375 15C20.425781 15 19.972656 15.449219 19.972656 16C19.972656 16.550781 20.425781 17 20.984375 17C21.546875 17 22 16.550781 22 16C22 15.449219 21.546875 15 20.984375 15 Z M 25.015625 15C24.453125 15 24 15.449219 24 16C24 16.550781 24.453125 17 25.015625 17C25.574219 17 26.027344 16.550781 26.027344 16C26.027344 15.449219 25.574219 15 25.015625 15 Z M 29.015625 15C28.453125 15 28 15.449219 28 16C28 16.550781 28.453125 17 29.015625 17C29.574219 17 30.027344 16.550781 30.027344 16C30.027344 15.449219 29.574219 15 29.015625 15 Z M 20.984375 19C20.425781 19 19.972656 19.449219 19.972656 20C19.972656 20.550781 20.425781 21 20.984375 21C21.546875 21 22 20.550781 22 20C22 19.449219 21.546875 19 20.984375 19 Z M 25.015625 19C24.453125 19 24 19.449219 24 20C24 20.550781 24.453125 21 25.015625 21C25.574219 21 26.027344 20.550781 26.027344 20C26.027344 19.449219 25.574219 19 25.015625 19 Z M 29.015625 19C28.453125 19 28 19.449219 28 20C28 20.550781 28.453125 21 29.015625 21C29.574219 21 30.027344 20.550781 30.027344 20C30.027344 19.449219 29.574219 19 29.015625 19 Z M 20.984375 23C20.425781 23 19.972656 23.449219 19.972656 24C19.972656 24.550781 20.425781 25 20.984375 25C21.546875 25 22 24.550781 22 24C22 23.449219 21.546875 23 20.984375 23 Z M 25.015625 23C24.453125 23 24 23.449219 24 24C24 24.550781 24.453125 25 25.015625 25C25.574219 25 26.027344 24.550781 26.027344 24C26.027344 23.449219 25.574219 23 25.015625 23 Z M 29.015625 23C28.453125 23 28 23.449219 28 24C28 24.550781 28.453125 25 29.015625 25C29.574219 25 30.027344 24.550781 30.027344 24C30.027344 23.449219 29.574219 23 29.015625 23 Z M 20.984375 27C20.425781 27 19.972656 27.449219 19.972656 28C19.972656 28.550781 20.425781 29 20.984375 29C21.546875 29 22 28.550781 22 28C22 27.449219 21.546875 27 20.984375 27 Z M 25.015625 27C24.453125 27 24 27.449219 24 28C24 28.550781 24.453125 29 25.015625 29C25.574219 29 26.027344 28.550781 26.027344 28C26.027344 27.449219 25.574219 27 25.015625 27 Z M 29.015625 27C28.453125 27 28 27.449219 28 28C28 28.550781 28.453125 29 29.015625 29C29.574219 29 30.027344 28.550781 30.027344 28C30.027344 27.449219 29.574219 27 29.015625 27 Z M 45.714844 31.207031C45.449219 32.390625 45 34.117188 43.980469 36.3125C42.433594 39.648438 39.890625 43.054688 35.84375 44L14.15625 44C10.109375 43.054688 7.566406 39.648438 6.019531 36.3125C5 34.117188 4.550781 32.394531 4.289063 31.210938C5.417969 31.421875 8.59375 32.035156 13.324219 32.613281C14.789063 32.792969 16.042969 33.714844 16.859375 35.054688C18.46875 37.707031 21.835938 39 25 39C28.171875 39 31.546875 37.699219 33.15625 35.035156C33.964844 33.695313 35.222656 32.78125 36.703125 32.59375C41.316406 32.015625 44.5625 31.414063 45.714844 31.207031Z" />
            </g>
          </svg>

          <div className="col-span-2">
            <p className="text-gray-800 font-semibold text-lg">
              Bathroom Appliance Store
            </p>
            <p className="text-gray-600 font-normal">
              Placerat vivamus lacus orci ex consectetuer cursus ultrices
              pretium dis
            </p>
          </div>
        </div>

        <p className="text-gray-400 text-sm">
          *Odio orci porta viverra tellus leo himenaeos lectus dapibus venenatis
          vestibulum sem feugiat ornare
        </p>
        <div className="flex">
          <button className="text-[#2b4daa] font-[500] figtree bg-secondary text-sm px-4 py-2 rounded shadow transition duration-500 uppercase hover:bg-[#2b4daa] hover:text-white">
            Discover More
          </button>
        </div>
      </div>
      <div className={`col-span-4 flex justify-center relative `}>
        <div
          className={`bg-linear-yellow p-3 ${inView ? "fade-in-right" : ""}`}
          ref={ref}>
          <img
            src="/images/whoweare/woman.jpg"
            alt="whoweare"
            className="w-full h-full object-cover"
          />
        </div>
        <div className=" absolute left-1/2 sm:left-0 top-0 sm:top-1/3 -translate-x-1/2">
          <div className=" relative ">
            <button
              className="h-20 w-20 flex bg-white transantion duration-300 ease-in  items-center justify-center relative shodow hover:bg-[#2b4daa] hover:text-white rounded-full p-4 shadow"
              onClick={() => setVideoShow(true)}>
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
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
                    d="M21.4086 9.35258C23.5305 10.5065 23.5305 13.4935 21.4086 14.6474L8.59662 21.6145C6.53435 22.736 4 21.2763 4 18.9671L4 5.0329C4 2.72368 6.53435 1.26402 8.59661 2.38548L21.4086 9.35258Z"
                    fill="#ffde16"
                  />{" "}
                </g>
              </svg>
              <span className="h-full w-full absolute top-0 left-0 rounded-full  bg-linear-blue "></span>
            </button>
          </div>
        </div>

        <div
          className={`absolute bottom-0 right-1/2 sm:right-0 bg-linear-yellow p-2 transform translate-y-1/3 translate-x-1/3 `}>
          <div
            className={`bg-white w-40 h-40 text-center flex flex-col justify-center items-center gap-2 `}>
            <p className="text-prim text-6xl font-bold">15+</p>
            <p className="text-gray-600 text-md uppercase">
              Years of Experience
            </p>
          </div>
        </div>
      </div>
      {videoShow && (
        <div
          className="fixed left-0 top-0 h-screen z-50 w-screen bg-black/40 flex items-center justify-center"
          onClick={() => setVideoShow(false)}>
          <iframe
            src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2F100028971624582%2Fvideos%2F831482151814246%2F&show_text=false&width=560&t=0"
            width={560}
            height={314}
            style={{ border: "none", overflow: "hidden", zIndex: 999 }}
            allowFullScreen="true"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          />
        </div>
      )}
    </div>
  );
}
