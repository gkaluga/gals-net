import { useState } from "react";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import { MdOutlineHeadsetMic } from "react-icons/md";
import {
  RiMoneyDollarBoxLine,
  RiShieldKeyholeLine,
  RiSpeedUpFill,
} from "react-icons/ri";
import { Button } from "@heroui/react";

const SecondSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Данные для слайдов
  const slidesData = [
    {
      title: "Подключить интернет",
      description: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr...",
      backgroundImage: "https://heroui.com/images/hero-card-complete.jpeg",
    },
    {
      title: "Подключить телевидение",
      description: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr...",
      backgroundImage: "https://heroui.com/images/hero-card-complete.jpeg",
    },
    {
      title: "Подключить домофон",
      description: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr...",
      backgroundImage: "https://heroui.com/images/hero-card-complete.jpeg",
    },
    {
      title: "Подключить камеры",
      description: "Lorem ipsum dolor sit amet, consetetur sadipscing elitr...",
      backgroundImage: "https://heroui.com/images/hero-card-complete.jpeg",
    },
  ];

  return (
    <div className="relative w-full sm:hidden block h-[500px] sm:h-[600px] overflow-hidden">
      {/* Основной слайдер */}
      <Swiper
        modules={[Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        className="h-full w-full rounded-lg"
      >
        {slidesData.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="w-full h-full flex items-center justify-center relative"
              style={{
                backgroundImage: `url(${slide.backgroundImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Полупрозрачный фон для текста */}
              <div className="absolute inset-0 bg-black bg-opacity-40"></div>

              {/* Текстовый блок */}
              <div className="relative z-10 text-white px-8 sm:px-20 text-center">
                <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                  {slide.title}
                </h2>
                <p className="text-sm sm:text-base mb-6">{slide.description}</p>
                <div className="flex flex-row flex-wrap items-center gap-4 mb-5">
                  <div className="flex items-center gap-3 w-full">
                    <RiSpeedUpFill size={30} />
                    <span className="text-lg font-medium">
                      Высокая скорость интернета
                    </span>
                  </div>
                  <div className="flex items-center gap-3 w-full">
                    <RiShieldKeyholeLine size={30} />
                    <span className="text-lg font-medium">
                      Надежная защита данных
                    </span>
                  </div>
                  <div className="flex items-center gap-3 w-full">
                    <MdOutlineHeadsetMic size={30} />
                    <span className="text-lg font-medium">
                      Круглосуточная поддержка
                    </span>
                  </div>
                  <div className="flex items-center gap-3 w-full">
                    <RiMoneyDollarBoxLine size={30} />
                    <span className="text-lg font-medium">Доступные цены</span>
                  </div>
                </div>
                <Button aria-label="Подключить" variant="shadow" color="primary" className="text-white w-64">
                  Подключить
                </Button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Минималистичный индикатор смены слайдов */}
      <div className="absolute bottom-5 left-1/2 z-10 transform -translate-x-1/2 flex gap-2">
        {slidesData.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              activeIndex === index ? "bg-white" : "bg-gray-400"
            }`}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default SecondSlider;
