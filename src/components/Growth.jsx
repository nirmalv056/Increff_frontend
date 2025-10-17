import { categoryData } from "../assets/data";

const Growth = () => {
  return (
    <div className="px-5 text-center py-10 lg:px-40 ">
      <h1 className="text-3xl font-bold pb-6 xl:text-5xl">
        Igniting <b className="text-[#f16466]">Change,</b> Fostering{" "}
        <b className="text-[#f16466]">Growth</b>
      </h1>
      <p className="xl:px-20">
        We are a retail SaaS company offering innovative software solutions to
        simplify complex inventory management, streamline omnichannel supply
        chain management, and optimize SaaS merchandising processes. Our
        data-driven solutions empower brands to automate decision-making and
        drive sustainable retail growth
      </p>
      <div className="flex flex-wrap py-5 justify-evenly">
        {categoryData.map((item) => (
          <div key={item.id} className="justify-items-center">
            <img
              src={item.image}
              alt=""
              className="w-30 items-center justify-center text-center"
            />
            <h3 className="text-5xl text-[#75C9C1] font-bold pb-3">
              {item.percentage}
            </h3>
            <p className="flex flex-wrap font-semibold text-xl">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Growth;
