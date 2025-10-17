import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { imageData } from "../assets/data";

const AwardSlider = () => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <div className="px-5 py-15 xl:px-40 bg-[#ECEFF3]">
      <h1 className="text-3xl font-bold text-center xl:text-5xl pb-5">
        Awards &<b className="text-[#f16466]"> Recognitions</b>
      </h1>
      <Slider {...settings}>
        {imageData.map((image) => (
          <div
            key={image.id}
            className="w-35 h-35 py-5 md:h-50 md:w-50 object-cover"
          >
            <img src={image.image} alt={image.alt} />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default AwardSlider;
