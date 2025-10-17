import { useState } from "react";
import img_left from "../assets/img-left.svg";
import img_right from "../assets/img-right.svg";
import { softwareData, solutionData } from "../assets/data";

const Challenges = () => {
  const [current, setCurrent] = useState(softwareData[0]);
  const [currentItem, setcurrentItem] = useState(solutionData[0]);

  return (
    <div className="pb-25 xl:px-40">
      <div className="grid px-5 py-15">
        <h1 className="text-center font-bold text-3xl px-5 py-10">
          We Tackle Tough Challenges In <br />
          <b className="text-[#F16466]">Innovative Ways</b>
        </h1>
        <p className="text-center pb-5">
          Advance retail tech solutions for modern-day supply chain complexities
        </p>
        <div className="justify-items-center hidden md:grid">
          <img src={img_left} alt="" />
        </div>
        <div className="grid">
          <div className="xl:px-35">
            <h1 className="text-[#002960] font-bold text-3xl pb-5">
              Merchandising Software
            </h1>
            <p className="pb-5">
              The science behind accurate merchandising and seamless omnichannel
              retail experiences
            </p>
          </div>
          <div className="grid gap-10 md:flex xl:flex justify-evenly">
            <div className="grid gap-5 md:gap-2">
              {/* Merchandising Softwar */}
              {softwareData.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setCurrent(item)}
                  className="grid border px-5 py-3 font-bold rounded-2xl items-center"
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="pb-3 md:w-80 lg:w-100">
              <img src={current.image} alt={current.label} className="pb-5" />
              <b>{current.heading}</b>
              <p>{current.text}</p>
              <a href="" className="underline text-[#F16466]">
                <b>{current.more}</b>
              </a>
            </div>
          </div>

          <div className="justify-items-center hidden md:grid">
            <img src={img_right} alt="" />
          </div>

          {/* OMNI Solution */}
          <div className="grid gap-10 md:flex justify-evenly">
            <div className="order-2 md:order-1 md:w-80 lg:w-100 lg:h-20">
              <img
                src={currentItem.image}
                alt={currentItem.label}
                className="pb-5 md:mt-9"
              />
              <p>
                <b>{currentItem.heading}</b> {currentItem.text}
              </p>
              <a
                href={current.link || "#"}
                className="underline text-[#F16466]"
              >
                <b>{currentItem.more}</b>
              </a>
            </div>
            <div className="order-1 md:order-2 grid gap-5">
              <div className="">
                <h1 className="text-[#002960] font-bold text-3xl pb-5">
                  OMNI Solution
                </h1>
                <p>
                  All-in-one platform for achieving omnichannel retail success
                </p>
              </div>
              <div className="grid gap-5 md:gap-2">
                {solutionData.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setcurrentItem(item)}
                    className={`grid border px-5 py-3 font-bold rounded-2xl items-center ${
                      currentItem.id === item.id ? "active" : ""
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    // </div>
  );
};

export default Challenges;
