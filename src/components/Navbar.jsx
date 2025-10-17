import { useState } from "react";
import logo from "../assets/logo.png";
import { IoIosArrowDown } from "react-icons/io";
import solution_img from "../assets/solution-img.webp";
import { Company, Software, Solution } from "../assets/data";
import { RiCloseFill, RiMenu3Fill } from "react-icons/ri";

const Navbar = () => {
  const [showMenu1, setShowMenu1] = useState(false);
  const [showMenu2, setShowMenu2] = useState(false);
  const [showMenu3, setShowMenu3] = useState(false);
  const [showMenu4, setShowMenu4] = useState(false);
  const [mobileMenuOpen, setMobileMenuopen] = useState(false);

  return (
    <div className="flex px-5 justify-between lg:px-10 lg:gap-10 xl:px-40 py-3 bg-black text-white font-bold text-center items-center">
      <div className="flex gap-10 items-center">
        <img src={logo} alt="Increff" className="w-50" />
        <div
          className="lg:hidden"
          onClick={() => setMobileMenuopen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <RiCloseFill size={30} />
          ) : (
            <RiMenu3Fill size={30} />
          )}
        </div>
        <ul className="hidden lg:flex gap-10 lg:gap-5 items-center">
          <li
            className="hover:text-[#F16466] cursor-pointer"
            onMouseEnter={() => setShowMenu1(true)}
            onMouseLeave={() => setShowMenu1(false)}
          >
            <span className="flex gap-1 items-center">
              Solutions
              <IoIosArrowDown className="text-xl" />
            </span>
            {showMenu1 && (
              <div className="flex absolute top-20 left-40 bg-white text-black  p-5 rounded-xl z-[1000]">
                <div className="mr-15">
                  <h4 className="text-bold text-2xl pb-5 underline">
                    Merchandising Software
                  </h4>
                  <ul>
                    {Software.map((item) => (
                      <p className="text-left p-2">{item.text}</p>
                    ))}
                  </ul>
                </div>
                <div className="mr-15 text-left">
                  <h4 className="text-bold text-2xl pb-5 underline">
                    OMNI Solution
                  </h4>
                  <ul>
                    {Solution.map((item) => (
                      <p className="text-left p-2">{item.text}</p>
                    ))}
                  </ul>
                </div>
                <div>
                  <img
                    src={solution_img}
                    alt="Retail"
                    className="rounded-xl w-80 h-80"
                  />
                </div>
              </div>
            )}
          </li>
          <li className="hover:text-[#F16466] cursor-pointer">Customers</li>
          <li
            className="hover:text-[#F16466] cursor-pointer"
            onMouseEnter={() => setShowMenu2(true)}
            onMouseLeave={() => setShowMenu2(false)}
          >
            <span className="flex gap-1 items-center">
              Company
              <IoIosArrowDown className="text-xl" />
            </span>
            {showMenu2 && (
              <div className="flex absolute top-20 left-140 bg-white text-black  p-5 rounded-xl z-[1000]">
                <ul>
                  {Company.map((item) => (
                    <p className="text-left p-2">{item.text}</p>
                  ))}
                </ul>
              </div>
            )}
          </li>
          <li
            className="hover:text-[#F16466] cursor-pointer"
            onMouseEnter={() => setShowMenu3(true)}
            onMouseLeave={() => setShowMenu3(false)}
          >
            <span className="flex gap-1 items-center">
              Success Stories
              <IoIosArrowDown className="text-xl" />
            </span>
            {showMenu3 && (
              <div className="flex absolute top-20 left-170 bg-white text-black  p-5 rounded-xl z-[1000]">
                <ul className="text-left">
                  <li className="p-2">Video Testimonials</li>
                  <li className="p-2">Case Studies</li>
                  <li className="p-2">Use Cases</li>
                </ul>
              </div>
            )}
          </li>
        </ul>
      </div>
      <ul className="hidden lg:flex gap-10 lg:gap-5 items-center">
        <li className="hover:text-[#F16466] cursor-pointer">Blogs</li>
        <li
          className="hover:text-[#F16466] cursor-pointer"
          onMouseEnter={() => setShowMenu4(true)}
          onMouseLeave={() => setShowMenu4(false)}
        >
          <span className="flex gap-1 items-center">
            Resources
            <IoIosArrowDown className="text-xl" />
          </span>
          {showMenu4 && (
            <div className="flex absolute top-20 right-65 bg-white text-black  p-5 rounded-xl z-[1000]">
              <ul className="text-left">
                <li className="p-2">Ebooks</li>
                <li className="p-2">Insight Reports</li>
              </ul>
            </div>
          )}
        </li>
        <li className="hover:text-[#F16466] cursor-pointer">Knowledge Base</li>
      </ul>
      {mobileMenuOpen && (
        <div className="lg:hidden p-2 top-15 absolute right-0 flex flex-col text-white bg-black">
          <div className="border-b border-white py-2">Solutions</div>
          <div className="border-b border-white py-2">Customers</div>
          <div className="border-b border-white py-2">Company</div>
          <div className="border-b border-white py-2">Success Stories</div>
          <div className="border-b border-white py-2">Blogs</div>
          <div className="border-b border-white py-2">Resources</div>
          <div className="border-b border-white py-2">Knowledge Base</div>
        </div>
      )}
    </div>
  );
};

export default Navbar;
