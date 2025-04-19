import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  useDisclosure,
} from "@heroui/react";
import { motion } from "framer-motion";
import React, { useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import AppModal from "../../GeneralsComponents/AppModal/AppModal";

type TariffType = {
  name: string;
  price: number;
  speed: number;
  isIcon?: any;
};

const Tariff: React.FC<TariffType> = ({ name, price, speed, isIcon }) => {
  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });
  const { isOpen, onOpen, onClose } = useDisclosure();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [modalPosition, setModalPosition] = useState({ x: 0, y: 0 });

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

  return (
    <>
      <motion.div
        ref={ref}
        whileHover={{
          scale: 1.05,
          boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)",
        }}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <Card className="p-5 w-80 bg-background/60 dark:bg-default-100/50 max-w-[610px] relative overflow-hidden">
          {isIcon && (
            <div className="absolute opacity-20 dark:opacity-70 top-40 left-20 transform translate-x-1/4 -translate-y-1/4 -rotate-12">
              {isIcon}
            </div>
          )}
          <CardHeader>
            <h3 className="font-bold text-3xl text-primary">{name}</h3>
          </CardHeader>
          <CardBody>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="my-2">
                <h4 className="text-grey text-2xl font-bold">Скорость:</h4>
                <p className="text-grey text-4xl font-bold">
                  {speed} <span className="text-base font-normal">Мбит/с</span>
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 5 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="my-2">
                <h4 className="text-grey text-2xl font-bold">Цена:</h4>
                <p className="text-grey text-4xl font-bold">
                  {price} <span className="text-base font-normal">₽/мес.</span>
                </p>
              </div>
            </motion.div>
          </CardBody>
          <CardFooter>
            <Button
              aria-label="Подключить"
              ref={buttonRef}
              onPress={handleOpenModal} // Добавляем ссылку на кнопку
              color="primary"
              className="text-white w-72"
              size="lg"
            >
              Подключить
            </Button>
          </CardFooter>
        </Card>
      </motion.div>
      <AppModal
        isOpen={isOpen}
        onClose={onClose}
        modalPosition={modalPosition}
      />
    </>
  );
};

export default Tariff;
