import React from "react";
import Image from "next/image";
export default function ChooseUs() {
  return (
    <div className="mx-auto py-4 sm:py-8   max-w-screen-2xl relative">
      <Image
        height={500}
        width={500}
        src="/images/chooseus/imgchoose.jpg"
        alt="chooseUs"
        className="w-full object-cover absolute top-0 left-0 h-full -z-10"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-4 sm:py-8 px-4 sm:px-16 relative">
        <div className="flex flex-col  py-8 px-6 sm:px-16 h-full   gap-4 bg-gray-50/90">
          <p className="text-gray-700 text-sm font-bold uppercase text-prim">
            Why Choose us
          </p>
          <p className="text-gray-800 text-3xl font-bold">
            Elevate Your Home, Elevate Your Happiness.
          </p>
          <p className="text-gray-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
            pellentesque, turpis vel tincidunt ultricies
          </p>
          <div className="flex flex-col gap-6">
            <div className="flex  flex-col sm:flex-row  items-center gap-2">
              <svg
                version="1.1"
                id="_x32_"
                xmlns="http://www.w3.org/2000/svg"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                viewBox="0 0 512 512"
                className="text-prim  h-16 w-16"
                xmlSpace="preserve"
                fill="currentColor">
                <g id="SVGRepo_bgCarrier" strokeWidth={0} />
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <style
                    type="text/css"
                    dangerouslySetInnerHTML={{
                      __html: "  .st0{fill:#2b4daa;}  ",
                    }}
                  />{" "}
                  <g>
                    {" "}
                    <path
                      className="st0"
                      d="M262.203,224.297H257.5h-99.469L78.672,333.438L260.719,512l7.5-7.359L442.75,333.438l-79.344-109.141H262.203 z M345.813,245.75l-14.656,65.109l-51.859-65.109H345.813z M259.984,251.953l56.422,70.797H204.766L259.984,251.953z M240.75,245.75l-50.563,64.844v0.016l-14.563-64.859H240.75z M159.188,259.156L159.188,259.156l14.297,63.594h-60.547 L159.188,259.156z M179.25,341.75l50.063,109.422L117.75,341.75H179.25z M260.719,474.172L200.125,341.75h121.172L260.719,474.172z M292.109,451.172l50.063-109.422h61.484L292.109,451.172z M347.938,322.75l14.313-63.594l0,0l46.234,63.594H347.938z"
                    />{" "}
                    <path
                      className="st0"
                      d="M501.219,181.906c-25.906,0-34.859-6.5-39.906-11.531c-5.016-5.047-11.531-14-11.531-39.906 c0-0.984-0.094-3.781-3.188-3.781c-3.078,0-3.188,2.797-3.188,3.781c0,25.906-6.516,34.859-11.547,39.906 c-5.047,5.031-14.016,11.531-39.891,11.531c-1,0-3.781,0.109-3.781,3.203c0,3.078,2.781,3.188,3.781,3.188 c25.875,0,34.844,6.516,39.891,11.547c5.031,5.031,11.547,14,11.547,39.906c0,1,0.109,3.766,3.188,3.766 c3.094,0,3.188-2.766,3.188-3.766c0-25.906,6.516-34.875,11.531-39.906c5.047-5.047,14-11.547,39.906-11.547 c1,0,3.781-0.094,3.781-3.203C505,182.031,502.219,181.906,501.219,181.906z"
                    />{" "}
                    <path
                      className="st0"
                      d="M115.891,84.656c35.609,0,47.922,8.969,54.844,15.875c6.922,6.922,15.859,19.25,15.859,54.859 c0,1.359,0.188,5.172,4.406,5.172c4.25,0,4.375-3.813,4.375-5.172c0-35.609,8.953-47.938,15.875-54.859 c6.906-6.922,19.219-15.875,54.844-15.875c1.359,0,5.188-0.125,5.188-4.375c0-4.219-3.828-4.406-5.188-4.406 c-35.625,0-47.938-8.938-54.844-15.844c-6.922-6.938-15.875-19.234-15.875-54.844C195.375,3.828,195.25,0,191,0 c-4.219,0-4.406,3.828-4.406,5.188c0,35.609-8.938,47.906-15.859,54.844c-6.922,6.906-19.234,15.844-54.844,15.844 c-1.359,0-5.188,0.172-5.188,4.406C110.703,84.5,114.531,84.656,115.891,84.656z"
                    />{" "}
                    <path
                      className="st0"
                      d="M114.453,196c0-2.828-2.563-2.938-3.469-2.938c-23.828,0-32.078-5.984-36.703-10.609 c-4.625-4.641-10.625-12.875-10.625-36.703c0-0.906-0.094-3.469-2.938-3.469c-2.813,0-2.938,2.563-2.938,3.469 c0,23.828-5.984,32.063-10.609,36.703c-4.641,4.625-12.891,10.609-36.703,10.609C9.547,193.063,7,193.172,7,196 s2.547,2.938,3.469,2.938c23.813,0,32.063,6,36.703,10.625c4.625,4.625,10.609,12.875,10.609,36.719 c0,0.906,0.125,3.453,2.938,3.453c2.844,0,2.938-2.547,2.938-3.453c0-23.844,6-32.094,10.625-36.719 c4.625-4.641,12.875-10.625,36.703-10.625C111.891,198.938,114.453,198.844,114.453,196z"
                    />{" "}
                  </g>{" "}
                </g>
              </svg>
              <div className="col-span-2">
                <p className="text-gray-800 font-semibold text-lg">
                  Top-Notch Quality
                </p>
                <p className="text-gray-600 font-normal">
                  Placerat vivamus lacus orci ex consectetuer cursus ultrices
                  pretium dis
                </p>
              </div>
            </div>
            <div className="flex  flex-col sm:flex-row  items-center gap-2">
              <svg
                viewBox="0 0 512 512"
                className="text-prim rotate-90 p-1 h-16 w-16"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor">
                <g id="SVGRepo_bgCarrier" strokeWidth={0} />
                <g
                  id="SVGRepo_tracerCarrier"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <g id="SVGRepo_iconCarrier">
                  {" "}
                  <path
                    fill="var(--ci-primary-color, #)"
                    d="M511.974,271.891a47.744,47.744,0,0,0-14.706-33.008L311.57,57.98a29.9,29.9,0,0,0-21.2-8.731H257.228l217.754,212.6.092.088a15.907,15.907,0,0,1,.741,22.337l-156.4,173.355,21.953,21.356L499.447,305.85A47.748,47.748,0,0,0,511.974,271.891Z"
                    className="ci-primary"
                  />{" "}
                  <path
                    fill="currentColor"
                    d="M426.9,283.161a23.924,23.924,0,0,0-5.231-24.742c-.106-.111-.2-.231-.306-.34L224.307,57.716l-.094-.094a31.791,31.791,0,0,0-22.628-9.373H60.194A44.244,44.244,0,0,0,16,92.443v141.1a32.121,32.121,0,0,0,10.045,23.28l210.32,200.2.077.073a23.817,23.817,0,0,0,16.409,6.508q.447,0,.9-.017a24.111,24.111,0,0,0,6.741-1.217,23.854,23.854,0,0,0,10.047-6.517L421.983,291.232A24.033,24.033,0,0,0,426.9,283.161ZM252.5,428.2,48.077,233.612,48,233.54V92.443A12.208,12.208,0,0,1,60.194,80.249h141.39l191.7,194.918Z"
                    className="ci-primary"
                  />{" "}
                  <path
                    fill="currentColor"
                    d="M140,112a52,52,0,1,0,52,52A52.059,52.059,0,0,0,140,112Zm0,72a20,20,0,1,1,20-20A20.023,20.023,0,0,1,140,184Z"
                    className="ci-primary"
                  />{" "}
                </g>
              </svg>

              <div>
                <p className="text-gray-800 font-semibold text-lg">
                  Competitive Pricing & Exclusive Discounts
                </p>
                <p className="text-gray-600 font-normal">
                  Placerat vivamus lacus orci ex consectetuer cursus ultrices
                  pretium dis
                </p>
              </div>
            </div>
            <div className="flex  flex-col sm:flex-row  items-center gap-2">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="p-1 h-16 w-16"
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
                    d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 13.5997 2.37562 15.1116 3.04346 16.4525C3.22094 16.8088 3.28001 17.2161 3.17712 17.6006L2.58151 19.8267C2.32295 20.793 3.20701 21.677 4.17335 21.4185L6.39939 20.8229C6.78393 20.72 7.19121 20.7791 7.54753 20.9565C8.88837 21.6244 10.4003 22 12 22Z"
                    stroke="#2b4daa"
                    strokeWidth="1.5"
                  />{" "}
                  <path
                    d="M8 10.5H16"
                    stroke="#2b4daa"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />{" "}
                  <path
                    d="M8 14H13.5"
                    stroke="#2b4daa"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />{" "}
                </g>
              </svg>

              <div>
                <p className="text-gray-800 font-semibold text-lg">
                  Expert Assistance & Support
                </p>
                <p className="text-gray-600 font-normal">
                  Placerat vivamus lacus orci ex consectetuer cursus ultrices
                  pretium dis
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
