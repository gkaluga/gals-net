import Slider from "../../components/HomeComponents/Slider/Slider";
import { Alert, Button, useDisclosure } from "@heroui/react";
import "swiper/swiper-bundle.css";
import { GiWhirlwind, GiWindSlap } from "react-icons/gi";
import Advantages from "../../components/GeneralsComponents/Advantages/Advantages";
import Tariff from "../../components/HomeComponents/Tariff/Tariff";
import { AnimatePresence, motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useRef, useState } from "react";
import AppModal from "../../components/GeneralsComponents/AppModal/AppModal";
import QuickConnect from "../../components/HomeComponents/QuickConnect/QuickConnect";
import News from "../../components/GeneralsComponents/News/News";
import SecondSlider from "../../components/HomeComponents/SecondSlider/SecondSlider";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Scrollbar } from "swiper/modules";
import { BsSpeedometer2 } from "react-icons/bs";
import { FaShieldAlt } from "react-icons/fa";
import { TbHeadset } from "react-icons/tb";
import { RiMoneyDollarBoxFill } from "react-icons/ri";

const Home = () => {
  const [refAlert, inViewAlert] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const [refTariffs, inViewTariffs] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const { isOpen, onOpen, onClose } = useDisclosure();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [modalPosition, setModalPosition] = useState({ x: 0, y: 0 });
  const [selectedType, setSelectedType] = useState<string>("apartment");

  const advantagesData = [
    {
      id: 1,
      icon: BsSpeedometer2,
      title: "Высокая скорость интернета",
      description:
        "Стабильное соединение для быстрой загрузки, видео и работы без задержек.",
    },
    {
      id: 1,
      icon: FaShieldAlt,
      title: "Надежная защита данных",
      description:
        "Защита от киберугроз и мошенников с помощью современных технологий.",
    },
    {
      id: 1,
      icon: TbHeadset,
      title: "Круглосуточная поддержка",
      description:
        "Готовы помочь в любое время дня и ночи. Решаем проблемы быстро и эффективно.",
    },
    {
      id: 1,
      icon: RiMoneyDollarBoxFill,
      title: "Доступные цены",
      description:
        "Прозрачные тарифы без скрытых комиссий. Подберем решение под любой бюджет.",
    },
  ];

  const allTariffs = [
    {
      name: "Тариф 1",
      price: 100,
      speed: 30,
      type: "apartment",
      isIcon: <GiWindSlap color="purple" size={200} />,
    },
    { name: "Тариф 2", price: 200, speed: 50, type: "apartment" },
    { name: "Тариф 3", price: 300, speed: 70, type: "apartment" },
    {
      name: "Тариф 4",
      price: 400,
      speed: 100,
      type: "apartment",
      isIcon: <GiWhirlwind color="purple" size={200} />,
    },
    {
      name: "Тариф 5",
      price: 100,
      speed: 40,
      type: "home",
      isIcon: <GiWindSlap color="purple" size={200} />,
    },
    { name: "Тариф 6", price: 200, speed: 60, type: "home" },
    { name: "Тариф 7", price: 300, speed: 80, type: "home" },
    { name: "Тариф 6", price: 200, speed: 60, type: "home" },
    { name: "Тариф 7", price: 300, speed: 80, type: "home" },
    {
      name: "Тариф 8",
      price: 400,
      speed: 110,
      type: "home",
      isIcon: <GiWhirlwind color="purple" size={200} />,
    },
  ];

  const filteredTariffs = allTariffs.filter(
    (tariff) => tariff.type === selectedType
  );

  const handleOpenModal = () => {
    if (buttonRef.current) {
      const buttonRect = buttonRef.current.getBoundingClientRect();
      setModalPosition({
        x: buttonRect.left + buttonRect.width / 2,
        y: buttonRect.top + buttonRect.height / 2,
      });
    }
    onOpen();
  };

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1300);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1300);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className="my-0 mx-auto sm:my-50px mw-1400px"
      style={{ maxWidth: "1400px" }}
    >
      <SecondSlider />

      <Slider />

      <motion.div
        ref={refAlert}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={inViewAlert ? { opacity: 1, scale: [0.5, 1.01, 1] } : {}}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        <div className="flex items-center justify-center w-full mt-10">
          <Alert
            color="warning"
            description="Для улучшения качества услуг мы проведем плановые технические работы. В это время возможны кратковременные перерывы в работе интернета. Мы приложим все усилия, чтобы минимизировать неудобства."
            title="Уведомление о важных технических работах"
            variant="flat"
          />
        </div>
      </motion.div>

      <QuickConnect handleOpenModal={handleOpenModal} buttonRef={buttonRef} />

      <Advantages title="Преимущества" items={advantagesData} />

      <AppModal
        isOpen={isOpen}
        onClose={onClose}
        modalPosition={modalPosition}
      />

      <motion.div
        ref={refTariffs}
        initial={{ opacity: 0, y: 50 }}
        animate={inViewTariffs ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="py-10 flex items-center flex-col">
          <h2 className="text-4xl font-bold mb-5">Тарифы</h2>
          <div className="flex gap-5 mb-7">
            <Button
              aria-label="Тарифы для дома"
              color={selectedType === "home" ? "primary" : "default"}
              variant={selectedType === "home" ? "solid" : "flat"}
              onPress={() => setSelectedType("home")}
            >
              Для дома
            </Button>
            <Button
              aria-label="Тарифы для квартиры"
              color={selectedType === "apartment" ? "primary" : "default"}
              variant={selectedType === "apartment" ? "solid" : "flat"}
              onPress={() => setSelectedType("apartment")}
            >
              Для квартиры
            </Button>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedType}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="flex flex-col items-center w-full"
            >
              {isMobile ? (
                <div className="flex flex-wrap justify-center gap-6 w-full">
                  {filteredTariffs.map((tariff, index) => (
                    <Tariff
                      key={index}
                      name={tariff.name}
                      price={tariff.price}
                      speed={tariff.speed}
                      isIcon={tariff.isIcon}
                    />
                  ))}
                </div>
              ) : (
                <Swiper
                  spaceBetween={0}
                  modules={[Scrollbar, Navigation]}
                  slidesPerView={4}
                  navigation={{
                    nextEl: ".swiper-button-next",
                    prevEl: ".swiper-button-prev",
                  }}
                  scrollbar={{
                    draggable: true,
                    el: ".swiper-scrollbar",
                    hide: false,
                  }}
                  className="w-full !px-8"
                >
                  {filteredTariffs.map((tariff, index) => (
                    <SwiperSlide key={index}>
                      <div className="flex justify-center m-5">
                        <Tariff
                          name={tariff.name}
                          price={tariff.price}
                          speed={tariff.speed}
                          isIcon={tariff.isIcon}
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                  <div className="swiper-scrollbar"></div>
                  <div className="swiper-button-prev group !text-[#a540ff]  text-2xl w-9 h-9 flex items-center justify-center transition-all duration-300 hover:!text-[#b561ff]"></div>
                  <div className="swiper-button-next group !text-[#a540ff]  text-2xl w-9 h-9 flex items-center justify-center transition-all duration-300 hover:!text-[#b561ff]"></div>
                </Swiper>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
      <h1 className="text-4xl font-bold text-center mb-10">Новости</h1>
      <News />
    </div>
  );
};

export default Home;
