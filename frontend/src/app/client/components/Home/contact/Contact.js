import React from "react";
import Image from "next/image";
export default function Contact() {
  return (
    <div className="flex flex-col  items-center justify-center">
      <div className="h-96 sm:h-[400px] w-full overflow-hidden relative">
        <Image
          height={400}
          width={400}
          src="/images/contact/banner.webp"
          alt="banner"
          className="w-full h-full object-cover absolute inset-0 object-center"
        />
        <div className="z-10 absolute inset-0 flex flex-col items-center justify-center gap-4">
          <h1 className="text-4xl sm:text-6xl font-bold  text-white ">
            Contact us
          </h1>
          <h1 className="text-xl sm:text-2xl font-semibobold  text-white ">
            We would love to hear from you.
          </h1>
        </div>
        <div className="bg-black/50 absolute inset-0 w-full h-full"></div>
      </div>
      <div className="max-w-screen-xl px-4 py-8 sm:px-0 sm:py-24  grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <h1 className="text-sm text-prim font-bold mb-4 uppercase">
            Get in touch
          </h1>
          <p className="text-gray-700 text-[37px] font-semibold leading-normal  mb-4 figtree">
            Don't hesitate to contact us for more information.
          </p>
          <p className="text-gray-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
            tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo
          </p>
        </div>
        <div className="grid grid-cols-1  sm:grid-cols-2 gap-6">
          <div className="flex flex-row gap-4">
            <svg
              className="w-16 h-16 p-3
               bg-secondary rounded-full"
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
                  d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z"
                  stroke="#2b4daa"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />{" "}
                <path
                  d="M12 22C16 18 20 14.4183 20 10C20 5.58172 16.4183 2 12 2C7.58172 2 4 5.58172 4 10C4 14.4183 8 18 12 22Z"
                  stroke="#2b4daa"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />{" "}
              </g>
            </svg>
            <div className="flex flex-col">
              <p className="text-gray-700 text-xl font-semibold leading-normal  mb-1 figtree">
                Location
              </p>
              <p className="text-gray-500">
                83, avenue de Londres, Tunis, Tunisia
              </p>
            </div>
          </div>
          <div className="flex flex-row gap-4">
            <svg
              className="w-20 h-16 p-3
               bg-secondary rounded-full"
              viewBox="0 -2.5 20 20"
              version="1.1"
              xmlns="http://www.w3.org/2000/svg"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              fill="#000000">
              <g id="SVGRepo_bgCarrier" strokeWidth={0} />
              <g
                id="SVGRepo_tracerCarrier"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g id="SVGRepo_iconCarrier">
                {" "}
                <title>email [#2b4daa]</title> <desc>Created with Sketch.</desc>{" "}
                <defs> </defs>{" "}
                <g
                  id="Page-1"
                  stroke="none"
                  strokeWidth={1}
                  fill="none"
                  fillRule="evenodd">
                  {" "}
                  <g
                    id="Dribbble-Light-Preview"
                    transform="translate(-340.000000, -922.000000)"
                    fill="#2b4daa">
                    {" "}
                    <g id="icons" transform="translate(56.000000, 160.000000)">
                      {" "}
                      <path
                        d="M294,774.474 L284,765.649 L284,777 L304,777 L304,765.649 L294,774.474 Z M294.001,771.812 L284,762.981 L284,762 L304,762 L304,762.981 L294.001,771.812 Z"
                        id="email-[#2b4daa]">
                        {" "}
                      </path>{" "}
                    </g>{" "}
                  </g>{" "}
                </g>{" "}
              </g>
            </svg>

            <div className="flex flex-col">
              <p className="text-gray-700 text-xl font-semibold leading-normal  mb-1 figtree">
                Email us
              </p>
              <p className="text-gray-500">
                soturasc@soturasc.com 
              </p>
            </div>
          </div>
          <div className="flex flex-row gap-4">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-16 h-16 p-3
               bg-secondary rounded-full"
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
                  d="M16.5562 12.9062L16.1007 13.359C16.1007 13.359 15.0181 14.4355 12.0631 11.4972C9.10812 8.55901 10.1907 7.48257 10.1907 7.48257L10.4775 7.19738C11.1841 6.49484 11.2507 5.36691 10.6342 4.54348L9.37326 2.85908C8.61028 1.83992 7.13596 1.70529 6.26145 2.57483L4.69185 4.13552C4.25823 4.56668 3.96765 5.12559 4.00289 5.74561C4.09304 7.33182 4.81071 10.7447 8.81536 14.7266C13.0621 18.9492 17.0468 19.117 18.6763 18.9651C19.1917 18.9171 19.6399 18.6546 20.0011 18.2954L21.4217 16.883C22.3806 15.9295 22.1102 14.2949 20.8833 13.628L18.9728 12.5894C18.1672 12.1515 17.1858 12.2801 16.5562 12.9062Z"
                  fill="#2b4daa"
                />{" "}
              </g>
            </svg>

            <div className="flex flex-col">
              <p className="text-gray-700 text-xl font-semibold leading-normal  mb-1 figtree">
                Call us
              </p>
              <p className="text-gray-500">
                Phone : +71 349 742
                <br /> Fax : +71 349 742
              </p>
            </div>
          </div>
          <div className="flex flex-row gap-4">
            <svg
              className="w-16 h-16 p-3
               bg-secondary rounded-full"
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
                  d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z"
                  stroke="#2b4daa"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />{" "}
                <path
                  d="M12 22C16 18 20 14.4183 20 10C20 5.58172 16.4183 2 12 2C7.58172 2 4 5.58172 4 10C4 14.4183 8 18 12 22Z"
                  stroke="#2b4daa"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />{" "}
              </g>
            </svg>
            <div className="flex flex-col">
              <p className="text-gray-700 text-xl font-semibold leading-normal  mb-1 figtree">
                Location
              </p>
              <p className="text-gray-500">
                83, avenue de Londres, Tunis, Tunisia
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full h-96 max-w-screen-xl my-8 rounded-xl overflow-hidden mx-auto bg-linear-yellow p-3">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3194.5434456520366!2d10.175793696256461!3d36.80549544644738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd34774aa3b953%3A0xf096c64d252c6221!2sSoturasc!5e0!3m2!1sfr!2stn!4v1726567416188!5m2!1sfr!2stn"
          className="w-full h-full"
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </div>
  );
}
