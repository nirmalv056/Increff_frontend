import React, { useState } from "react";
import { Menu, Content } from "../assets/data";
import { IoMdArrowRoundForward } from "react-icons/io";

const Resources = () => {
  const [activeMenu, setActiveMenu] = useState("Video Testimonials");
  return (
    <div className="py-10 lg:px-40">
      <h1 className="text-center font-bold text-3xl py-5">Resources</h1>
      <div className="grid px-5 md:flex gap-5 lg:gap-20">
        <div className="">
          {/* Menu  */}
          {Menu.map((items) => (
            <div
              key={items}
              className={`border py-5 bg-[#F6F7FB] rounded text-center font-semibold text-xl md:w-85 lg:w-80  ${
                activeMenu === items ? "active" : ""
              }`}
              onClick={() => setActiveMenu(items)}
            >
              {items}
            </div>
          ))}
        </div>
        <div className="border rounded-2xl px-2 py-2 lg:px-9 lg:py-5">
          {/* Content  */}
          <div className="grid gap-2 lg:gap-10 lg:flex flex-wrap">
            {Content[activeMenu]?.map((item, index) => (
              <div key={index} className="border rounded-2xl w-80">
                <img
                  src={item.image}
                  alt=""
                  className="flex rounded-tl-2xl rounded-tr-2xl"
                />
                <div className="px-5 py-5 gap-5">
                  <span className="bg-[#E6EFFA] px-3 rounded-2xl text-[#002960] py-1 my-5">
                    {item.heading}
                  </span>
                  <h3 className="py-5 text-[#002960] text-xl font-semibold">
                    {item.title}
                  </h3>
                  <p className="text-[#777777] font-semibold pb-5">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="justify-items-center pt-2 lg:pt-5">
            <span className="flex gap-3 px-5 rounded-2xl py-2 bg-[#f16466] text-white items-center">
              See All <IoMdArrowRoundForward />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;
