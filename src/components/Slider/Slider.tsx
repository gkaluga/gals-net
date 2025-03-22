import { useEffect, useState } from "react";
import { Thumbs, Navigation, Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { Swiper as SwiperType } from "swiper/types";
import "swiper/swiper-bundle.css";
import { MdOutlineHeadsetMic } from "react-icons/md";
import {
  RiMoneyDollarBoxLine,
  RiShieldKeyholeLine,
  RiSpeedUpFill,
} from "react-icons/ri";
import { Button, Image } from "@heroui/react";

const Slider = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType>();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [remainingTime, setRemainingTime] = useState<number>(5.0);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsReady(true);
    }, 10);

    return () => clearTimeout(timeout);
  }, []);
  return (
    <div className="sm:block hidden">
      <Swiper
        spaceBetween={20}
        slidesPerView={1}
        thumbs={{ swiper: thumbsSwiper }}
        modules={[Thumbs, Navigation, Pagination, Autoplay]}
        className="main-slider"
        autoplay={{
          delay: 5000,
          disableOnInteraction: true,
          pauseOnMouseEnter: true,
        }}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        onAutoplayPause={(swiper) => {
          setIsPaused(true);
          setRemainingTime(swiper.autoplay.timeLeft / 1000);
        }}
        onAutoplayResume={() => setIsPaused(false)}
        onInit={(_) => {
          setActiveIndex(0);
          setIsPaused(false);
        }}
        onAutoplayTimeLeft={(_, timeLeft) => {
          if (isPaused) {
            setRemainingTime(timeLeft / 1000);
          }
        }}
      >
        <SwiperSlide>
          <div className="py-20 pb-32 flex justify-around items-center">
            <div className="w-1/2">
              <h2 className="text-4xl font-bold mb-5">Подключить интернет</h2>
              <p className="mb-5">
                Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed
                diam nonumy eirmod tempor invidunt ut labore et dolore magna
                aliquyam erat, sed diam voluptua. At vero eos et accusam et
                justo duo dolores et ea rebum. 
              </p>
              <div className="flex flex-row flex-wrap items-center gap-4 mb-5">
                <div className="flex items-center gap-3 w-72">
                  <RiSpeedUpFill size={30} />
                  <span className="text-lg font-medium">
                    Высокая скорость интернета
                  </span>
                </div>
                <div className="flex items-center gap-3 w-72">
                  <RiShieldKeyholeLine size={30} />
                  <span className="text-lg font-medium">
                    Надежная защита данных
                  </span>
                </div>
                <div className="flex items-center gap-3 w-72">
                  <MdOutlineHeadsetMic size={30} />
                  <span className="text-lg font-medium">
                    Круглосуточная поддержка
                  </span>
                </div>
                <div className="flex items-center gap-3 w-72">
                  <RiMoneyDollarBoxLine size={30} />
                  <span className="text-lg font-medium">Доступные цены</span>
                </div>
              </div>
              <Button variant="shadow" color="primary" className="text-white w-72" size="lg">
                Подключить
              </Button>
            </div>
            <div className="w-2/5">
              <Image
                isBlurred
                src="https://heroui.com/images/hero-card-complete.jpeg"
              />
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="py-20 pb-32 flex justify-around items-center">
            <div className="w-1/2">
              <h2 className="text-4xl font-bold mb-5">
                Подключить телевидение
              </h2>
              <p className="mb-5">
                Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed
                diam nonumy eirmod tempor invidunt ut labore et dolore magna
                aliquyam erat, sed diam voluptua. At vero eos et accusam et
                justo duo dolores et ea rebum.
              </p>
              <div className="flex flex-row flex-wrap items-center gap-4 mb-5">
                <div className="flex items-center gap-3 w-72">
                  <RiSpeedUpFill size={30} />
                  <span className="text-lg font-medium">
                    Высокая скорость интернета
                  </span>
                </div>
                <div className="flex items-center gap-3 w-72">
                  <RiShieldKeyholeLine size={30} />
                  <span className="text-lg font-medium">
                    Надежная защита данных
                  </span>
                </div>
                <div className="flex items-center gap-3 w-72">
                  <MdOutlineHeadsetMic size={30} />
                  <span className="text-lg font-medium">
                    Круглосуточная поддержка
                  </span>
                </div>
                <div className="flex items-center gap-3 w-72">
                  <RiMoneyDollarBoxLine size={30} />
                  <span className="text-lg font-medium">Доступные цены</span>
                </div>
              </div>
              <Button variant="shadow" color="primary" className="text-white w-72" size="lg">
                Подключить
              </Button>
            </div>
            <div className="w-2/5">
              <Image
                isBlurred
                src="https://heroui.com/images/hero-card-complete.jpeg"
              />
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="py-20 pb-32 flex justify-around items-center">
            <div className="w-1/2">
              <h2 className="text-4xl font-bold mb-5">Подключить домофон</h2>
              <p className="mb-5">
                Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed
                diam nonumy eirmod tempor invidunt ut labore et dolore magna
                aliquyam erat, sed diam voluptua. At vero eos et accusam et
                justo duo dolores et ea rebum.
              </p>
              <div className="flex flex-row flex-wrap items-center gap-4 mb-5">
                <div className="flex items-center gap-3 w-72">
                  <RiSpeedUpFill size={30} />
                  <span className="text-lg font-medium">
                    Высокая скорость интернета
                  </span>
                </div>
                <div className="flex items-center gap-3 w-72">
                  <RiShieldKeyholeLine size={30} />
                  <span className="text-lg font-medium">
                    Надежная защита данных
                  </span>
                </div>
                <div className="flex items-center gap-3 w-72">
                  <MdOutlineHeadsetMic size={30} />
                  <span className="text-lg font-medium">
                    Круглосуточная поддержка
                  </span>
                </div>
                <div className="flex items-center gap-3 w-72">
                  <RiMoneyDollarBoxLine size={30} />
                  <span className="text-lg font-medium">Доступные цены</span>
                </div>
              </div>
              <Button variant="shadow" color="primary" className="text-white w-72" size="lg">
                Подключить
              </Button>
            </div>
            <div className="w-2/5">
              <Image
                isBlurred
                src="https://heroui.com/images/hero-card-complete.jpeg"
              />
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="py-20 pb-32 flex justify-around items-center">
            <div className="w-1/2">
              <h2 className="text-4xl font-bold mb-5">Подключить камеры</h2>
              <p className="mb-5">
                Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed
                diam nonumy eirmod tempor invidunt ut labore et dolore magna
                aliquyam erat, sed diam voluptua. At vero eos et accusam et
                justo duo dolores et ea rebum.
              </p>
              <div className="flex flex-row flex-wrap items-center gap-4 mb-5">
                <div className="flex items-center gap-3 w-72">
                  <RiSpeedUpFill size={30} />
                  <span className="text-lg font-medium">
                    Высокая скорость интернета
                  </span>
                </div>
                <div className="flex items-center gap-3 w-72">
                  <RiShieldKeyholeLine size={30} />
                  <span className="text-lg font-medium">
                    Надежная защита данных
                  </span>
                </div>
                <div className="flex items-center gap-3 w-72">
                  <MdOutlineHeadsetMic size={30} />
                  <span className="text-lg font-medium">
                    Круглосуточная поддержка
                  </span>
                </div>
                <div className="flex items-center gap-3 w-72">
                  <RiMoneyDollarBoxLine size={30} />
                  <span className="text-lg font-medium">Доступные цены</span>
                </div>
              </div>
              <Button variant="shadow" color="primary" className="text-white w-72" size="lg">
                Подключить
              </Button>
            </div>
            <div className="w-2/5">
              <Image
                isBlurred
                src="https://heroui.com/images/hero-card-complete.jpeg"
              />
            </div>
          </div>
        </SwiperSlide>
      </Swiper>

      <Swiper
        onSwiper={(swiper) => setThumbsSwiper(swiper)}
        slidesPerView={5}
        freeMode={true}
        watchSlidesProgress={true}
        spaceBetween={10}
        modules={[Thumbs]}
        wrapperClass="flex justify-center"
        className="thumbs-slider"
        style={{ marginTop: "-60px" }}
      >
        {["Интернет", "Телевидение", "Домофон", "Камеры"].map(
          (title, index) => (
            <SwiperSlide key={index}>
              <div
                className="hover:scale-105 transition-transform duration-300"
                style={{
                  cursor: "pointer",
                  padding: 10,
                  borderRadius: 4,
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <span className="text-sm font-medium text-foreground">
                  {title}
                </span>
                <div
                  style={{
                    position: "absolute",
                    bottom: 3,
                    left: 0,
                    height: "3px",
                    backgroundColor: "lightgray",
                    width: "100%",
                    borderRadius: 10,
                  }}
                ></div>
                <div
                  style={{
                    position: "absolute",
                    bottom: 3,
                    left: 0,
                    height: "3px",
                    borderRadius: 10,
                    backgroundColor:
                      activeIndex === index ? "#7828c8" : "bg-background",
                    width:
                      isReady && activeIndex === index && !isPaused
                        ? "100%"
                        : "0%",
                    transition:
                      isReady && activeIndex === index && !isPaused
                        ? `width ${remainingTime}s linear`
                        : "none",
                  }}
                  key={activeIndex === index ? "active" : "inactive"}
                ></div>
              </div>
            </SwiperSlide>
          )
        )}
      </Swiper>
    </div>
  );
};

export default Slider;
