const Banner = () => {
  return (
      <div className="bg-gray-600 text-white h-100 px-5 py-15 md:py-30  md:h-150 lg:h-120 lg:px-5 xl:px-40">
        <h1 className="text-3xl font-bold pb-5 md:text-5xl md:pb-10 xl:pb-5">
          Our DNA <br /> <p className="text-[#75C9C1]">Incredible Efficiency</p>
        </h1>
        <p className="flex pb-5 font-semibold md:pb-10">
          Catalyzing extraordinary efficiency and agility within the retail
          supply chain ecosystem to bring your customers closer to you.
        </p>
        <a
          href="#"
          className="bg-[#F16466] rounded-3xl px-5 py-3 font-semibold"
        >
          Request Demo
        </a>
      </div>
  );
};

export default Banner;
