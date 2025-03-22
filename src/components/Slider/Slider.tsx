import React, { useEffect, useState } from "react";
import { Thumbs, Navigation, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperType } from "swiper/types";
import "swiper/swiper-bundle.css";
import { Progress } from "@heroui/react";
import Slide from "../Slide/Slide";

const Slider = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType>();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [remainingTime, setRemainingTime] = useState<number>(4.5);

  // Состояние для отслеживания текущего времени автоплея
  const [autoplayActive, setAutoplayActive] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsReady(true);
    }, 10);
    return () => clearTimeout(timeout);
  }, []);

  // Обновляем remainingTime при изменении activeIndex
  useEffect(() => {
    if (isReady) {
      setRemainingTime(4.5); // Сбрасываем таймер при смене слайда
    }
  }, [activeIndex, isReady]);

  // Таймер для обновления remainingTime каждые 100мс
  useEffect(() => {
    if (!autoplayActive || !isReady) return;

    const interval = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 0) return 0; // Останавливаем таймер, если время истекло
        return prev - 0.1; // Уменьшаем время на 0.1 секунды
      });
    }, 100);

    return () => clearInterval(interval); // Очищаем интервал при размонтировании или паузе
  }, [autoplayActive, isReady]);

  // Данные для слайдов
  const slidesData = [
    {
      title: "Подключить интернет",
      description:
        "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.",
      imageUrl: "https://heroui.com/images/hero-card-complete.jpeg",
    },
    {
      title: "Подключить телевидение",
      description:
        "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.",
      imageUrl: "https://heroui.com/images/hero-card-complete.jpeg",
    },
    {
      title: "Подключить домофон",
      description:
        "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.",
      imageUrl: "https://heroui.com/images/hero-card-complete.jpeg",
    },
    {
      title: "Подключить камеры",
      description:
        "Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua.",
      imageUrl: "https://heroui.com/images/hero-card-complete.jpeg",
    },
  ];

  return (
    <div className="sm:block hidden">
      {/* Основной слайдер */}
      <Swiper
        spaceBetween={20}
        slidesPerView={1}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[Thumbs, Navigation, Pagination, Autoplay]}
        className="main-slider"
        autoplay={{
          delay: 5000,
          disableOnInteraction: false, // Разрешаем автоплей даже при взаимодействии
          pauseOnMouseEnter: true, // При наведении курсора — пауза
        }}
        onSlideChange={(swiper) => {
          setActiveIndex(swiper.activeIndex);
        }}
        onAutoplayPause={() => {
          setAutoplayActive(false); // Останавливаем таймер
        }}
        onAutoplayResume={() => {
          setAutoplayActive(true); // Возобновляем таймер
        }}
        onInit={() => {
          setActiveIndex(0);
        }}
      >
        {slidesData.map((slide, index) => (
          <SwiperSlide key={index}>
            <Slide title={slide.title} description={slide.description} imageUrl={slide.imageUrl} />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Миниатюры */}
      <Swiper
        onSwiper={(swiper) => setThumbsSwiper(swiper)}
        slidesPerView={6}
        freeMode={true}
        watchSlidesProgress={true}
        spaceBetween={10}
        modules={[Thumbs]}
        wrapperClass="flex justify-center"
        className="thumbs-slider"
        style={{ marginTop: "-60px" }}
      >
        {slidesData.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="hover:scale-105 transition-transform duration-300 flex flex-col items-center justify-center cursor-pointer p-2.5 rounded-md"
            >
              <span className="text-sm font-medium text-foreground mb-2">
                {slide.title}
              </span>
              <Progress
                value={
                  isReady && activeIndex === index
                    ? (1 - remainingTime / 5) * 100 // Вычисляем процент прогресса
                    : 0
                }
                color="primary"
                size="sm"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Slider;