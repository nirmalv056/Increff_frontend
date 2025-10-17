import footerlogo from "../assets/footerlogo.webp";
import { Links, Software, Solution } from "../assets/data";
import photo1 from "../assets/photo1.png";
import photo2 from "../assets/photo2.png";
import photo3 from "../assets/photo3.png";
import photo4 from "../assets/photo4.png";
import { TiSocialLinkedinCircular } from "react-icons/ti";
import { FaYoutube } from "react-icons/fa6";
import { CiLocationOn } from "react-icons/ci";
import { MdKeyboardArrowRight } from "react-icons/md";

const Footer = () => {
  return (
    <div className="bg-[#141c28] text-[#bfbfbf] px-5 lg:px-40">
      <div className="py-10 md:flex lg:flex gap-10 items-center">
        <div className="md:flex gap-5 items-center lg:flex">
          <div className="justify-items-center">
            <img src={footerlogo} alt="" />
          </div>
          <div className="py-5 grid">
            <h1 className="text-3xl font-bold text-white text-center md:flex">
              Newsletter
            </h1>
            <p className="text-[#bfbfbf] text-center md:flex md:text-left lg:flex flex-wrap">
              Be the first to know about all Merchandising Software & Omni
              Solution updates
            </p>
          </div>
        </div>
        <div className="text-center">
          <div className="pb-3 md:flex">
            <input
              type="text"
              className="border w-35 md:w-60 bg-white outline-none py-2 rounded-bl-3xl rounded-tl-3xl"
            />
            <button className="bg-[#ef573f] py-2.5 px-5 rounded-br-3xl rounded-tr-3xl text-white">
              Subscribe
            </button>
          </div>
          <p className=" text-white">
            By submitting this form, you agree to our{" "}
            <b className="text-[#e26868]">privacy policy</b>
          </p>
        </div>
      </div>
      <hr className="" />
      <div className="grid py-10 gap-10 md:flex  justify-between">
        <div className="pt-1">
          <h1 className="text-3xl font-bold text-white pb-3">
            Merchandising <br />
            Software
          </h1>
          {Software.map((item) => (
            <p key={item.id} className="flex items-center pb-1">
              <MdKeyboardArrowRight />
              {item.text}
            </p>
          ))}
        </div>
        <div className="pt-">
          <h1 className="text-3xl font-bold text-white pb-3">
            OMNI <br />
            Solution
          </h1>
          {Solution.map((item) => (
            <p key={item.id} className="flex items-center pb-1">
              <MdKeyboardArrowRight />
              {item.text}
            </p>
          ))}
        </div>
        <div className="pt-">
          <h1 className="text-3xl font-bold text-white pb-3">
            Quick <br />
            Links
          </h1>
          {Links.map((item) => (
            <p key={item.id} className="flex items-center pb-1">
              <MdKeyboardArrowRight />
              {item.text}
            </p>
          ))}
        </div>
      </div>
      <hr />
      <div className="flex justify-between">
        <div className="grid">
          <h1 className="py-2 font-semibold text-white">
            Available on: <br />
            Leading Cloud Marketplaces
          </h1>
          <div className="grid pb-10">
            <img src={photo1} alt="" className="w-50" />
            <img src={photo2} alt="" className="w-50" />
          </div>
        </div>
        <div className="grid">
          <h1 className="py-2 font-semibold text-white text-end">
            Check us out on: <br />
            Trusted Review Platforms
          </h1>
          <div className="grid pb-10">
            <img src={photo3} alt="" className="w-50" />
            <img src={photo4} alt="" className="w-50" />
          </div>
        </div>
      </div>
      <hr />
      <div className="text-center py-5 md:flex justify-between">
        <button className="bg-[#F16466] px-5 py-2 font-semibold text-2xl rounded-2xl text-white">
          Contact Us
        </button>
        <div className="py-2 gap-5">
          <h2 className="text-xl text-white">Our Locations</h2>
          <p>New York | Bengaluru | London | Dubai | Singapore</p>
        </div>
        <div>
          <p className="flex items-center">
            <CiLocationOn size={50} className="text-white pb-5" />
            3rd Floor, The Hub Unit 1, Sarjapur - Marathahalli Rd, <br />{" "}
            Bellandur, Bengaluru, Karnataka 560103
          </p>
          <div className="flex text-white justify-center gap-5">
            <TiSocialLinkedinCircular size={30} />
            <FaYoutube size={30} />
          </div>
        </div>
      </div>
      <div className="bg-black text-center py-2 text-white">
        <p>Copyright 2025 | All Rights Reserved by Increff.com</p>
      </div>
    </div>
  );
};

export default Footer;
