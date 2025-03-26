import { Button, Image } from "@heroui/react";
import {
  RiSpeedUpFill,
  RiShieldKeyholeLine,
  RiMoneyDollarBoxLine,
} from "react-icons/ri";
import { MdOutlineHeadsetMic } from "react-icons/md";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import React from "react";

const QuickConnect: React.FC<{
  handleOpenModal: () => void;
  buttonRef: React.RefObject<HTMLButtonElement | null>;
}> = ({ handleOpenModal, buttonRef }) => {
  const [refFeatures, inViewFeatures] = useInView({
    triggerOnce: true,
    threshold: 0.4,
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inViewFeatures ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="py-10 flex gap-32 sm:justify-between justify-center items-center">
        <div className="w-1/2 sm:block hidden">
          <Image
            isBlurred
            src="https://heroui.com/images/hero-card-complete.jpeg"
            className="w-full h-auto object-cover"
          />
        </div>
        <div className="w-11/12 sm:w-1/2 flex flex-col sm:items-start items-center">
          <h2 className="text-4xl font-bold mb-5 sm:text-left text-center">
            Кнопка для быстрого подключения
          </h2>
          <p className="mb-5 sm:text-left text-center">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
            nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam
            erat, sed diam voluptua. At vero eos et accusam et justo duo dolores
            et ea rebum.
          </p>
          <motion.div
            ref={refFeatures}
            initial={{ opacity: 0, y: 20 }}
            animate={inViewFeatures ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex flex-row flex-wrap items-center justify-between gap-4 mb-5">
              <div className="flex items-center sm:justify-normal justify-center gap-3 w-full">
                <RiSpeedUpFill size={30} />
                <span className="text-lg font-medium">
                  Высокая скорость интернета
                </span>
              </div>
              <div className="flex items-center sm:justify-normal justify-center gap-3 w-full">
                <RiShieldKeyholeLine size={30} />
                <span className="text-lg font-medium">
                  Надежная защита данных
                </span>
              </div>
              <div className="flex items-center sm:justify-normal justify-center gap-3 w-full">
                <MdOutlineHeadsetMic size={30} />
                <span className="text-lg font-medium">
                  Круглосуточная поддержка
                </span>
              </div>
              <div className="flex items-center sm:justify-normal justify-center gap-3 w-full">
                <RiMoneyDollarBoxLine size={30} />
                <span className="text-lg font-medium">Доступные цены</span>
              </div>
            </div>
          </motion.div>
          <Button
            aria-label="Подключить"
            ref={buttonRef}
            onPress={handleOpenModal}
            color="primary"
            variant="shadow"
            className="text-white w-72"
            size="lg"
          >
            Подключить
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default QuickConnect;
