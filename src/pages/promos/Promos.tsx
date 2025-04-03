import React, { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Button,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@heroui/react";
import { FaGift, FaClock, FaStar, FaPercent } from "react-icons/fa";

const Promos = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  // Анимация для контейнера
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Задержка между элементами
      },
    },
  };

  // Анимация для дочерних элементов
  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  // Данные для акций
  const promosData = [
    {
      id: 1,
      icon: FaGift,
      title: "Подарок при подключении",
      description:
        "Получите бесплатный домофон при подключении услуги интернета.",
      buttonText: "Узнать больше",
      buttonLink: "#",
    },
    {
      id: 2,
      icon: FaClock,
      title: "Ограниченное предложение",
      description:
        "Скидка 20% на тарифы для новых клиентов действует до конца месяца.",
      buttonText: "Активировать",
      buttonLink: "#",
    },
    {
      id: 3,
      icon: FaStar,
      title: "Рекомендуйте друзей",
      description:
        "За каждого друга, который подключится по вашей рекомендации, получите месяц бесплатного обслуживания.",
      buttonText: "Участвовать",
      buttonLink: "#",
    },
    {
      id: 4,
      icon: FaPercent,
      title: "Скидка 50% на телевидение",
      description:
        "При подключении интернета и телевидения вместе — скидка 50% на первый месяц.",
      buttonText: "Подключить",
      buttonLink: "#",
    },
  ];

  // Самая выгодная акция (первая в массиве)
  const bestPromo = promosData[0];

  // Состояние для управления модальным окном и выбранной акцией
  const [selectedPromo, setSelectedPromo] = useState<typeof bestPromo | null>(null);
  const { isOpen, onOpen, onClose } = useDisclosure();

  // Функция для открытия модального окна
  const handleOpenModal = (promo:any) => {
    setSelectedPromo(promo);
    onOpen();
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 mx-auto" style={{ maxWidth: "1400px" }}>
      {/* Баннер с самой выгодной акцией */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="mb-12 rounded-3xl py-6 overflow-hidden shadow-lg bg-gradient-to-r from-primary-500 to-primary-700 text-white"
      >
        <div className="p-8 sm:p-12 flex flex-col items-center justify-center text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">{bestPromo.title}</h1>
          <p className="text-lg sm:text-xl mb-6">{bestPromo.description}</p>
          <Button
            variant="shadow"
            size="lg"
            onClick={() => handleOpenModal(bestPromo)}
            className="text-primary-700 hover:text-primary-900 bg-white"
          >
            {bestPromo.buttonText}
          </Button>
        </div>
      </motion.div>

      {/* Блок с остальными акциями */}
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {promosData.map(({ id, icon: Icon, title, description, buttonText }) => (
          <motion.div key={id} variants={itemVariants}>
            <Card shadow="md" radius="lg" className="p-6 h-full flex flex-col justify-between">
              {/* Иконка */}
              <div className="flex justify-center items-center w-16 h-16 bg-primary-100 rounded-full mx-auto mb-4">
                <Icon size={32} className="text-primary-600" />
              </div>

              {/* Заголовок */}
              <CardHeader className="justify-center">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white text-center">
                  {title}
                </h3>
              </CardHeader>

              {/* Описание */}
              <CardBody>
                <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
                  {description}
                </p>
              </CardBody>

              {/* Кнопка */}
              <CardFooter className="flex justify-center mt-4">
                <Button
                  color="primary"
                  variant="shadow"
                  size="md"
                  onPress={() =>
                    handleOpenModal({ id, title, description, buttonText })
                  }
                >
                  {buttonText}
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Модальное окно */}
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalContent>
          {(onClose) => (
            <>
              {selectedPromo && (
                <>
                  <ModalHeader className="text-xl font-bold text-center">
                    {selectedPromo.title}
                  </ModalHeader>
                  <ModalBody>
                    <p className="text-gray-600 dark:text-gray-400 text-center">
                      {selectedPromo.description}
                    </p>
                  </ModalBody>
                  <ModalFooter className="flex justify-center">
                    <Button
                      color="primary"
                      variant="shadow"
                      onPress={onClose}
                    >
                      Понятно
                    </Button>
                  </ModalFooter>
                </>
              )}
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
};

export default Promos;