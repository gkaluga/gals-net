import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Button,
  Input,
  Image,
  Accordion,
  AccordionItem,
} from "@heroui/react";
import {
  FaUnlockAlt,
  FaMicrophone,
  FaVideo,
  FaLock,
  FaKey,
  FaDesktop,
} from "react-icons/fa";
import Advantages from "../../components/GeneralsComponents/Advantages/Advantages";
import { useEffect } from "react";

const Intercom = () => {
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.2 });

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const advantagesData = [
    {
      id: 1,
      icon: FaUnlockAlt,
      title: "Удобное управление доступом через смартфон",
    },
    { id: 2, icon: FaMicrophone, title: "Двусторонняя связь с посетителями" },
    { id: 3, icon: FaVideo, title: "Видеонаблюдение в высоком разрешении" },
    { id: 4, icon: FaLock, title: "Надежная защита от взломов" },
  ];

  return (
    <div className="py-10 mx-auto" style={{ maxWidth: "1400px" }}>
      {/* Заголовок страницы */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card
          className="relative overflow-hidden rounded-xl shadow-lg p-6 lg:p-12 flex flex-col-reverse lg:flex-row items-center justify-between lg:h-[500px] bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://heroui.com/images/hero-card-complete.jpeg)",
          }}
        >
          {/* Затемнение фона */}
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>

          {/* Контент карточки */}
          <Card
            shadow="md"
            radius="lg"
            className="p-6 w-full sm:w-1/2 lg:mt-0 mt-10"
          >
            <CardHeader className="flex justify-center">
              <h2 className="text-2xl font-semibold text-center">
                Оставить заявку
              </h2>
            </CardHeader>
            <CardBody>
              <form className="space-y-4">
                <Input
                  variant="underlined"
                  label="Имя"
                  placeholder="Введите ваше имя"
                  size="lg"
                />
                <Input
                  variant="underlined"
                  label="Телефон"
                  placeholder="Введите ваш номер телефона"
                  type="tel"
                  size="lg"
                />
                <Input
                  variant="underlined"
                  label="Email"
                  placeholder="Введите ваш email"
                  type="email"
                  size="lg"
                />
              </form>
            </CardBody>
            <CardFooter className="flex justify-center">
              <Button
                color="primary"
                variant="shadow"
                className="w-full"
                size="md"
              >
                Отправить заявку
              </Button>
            </CardFooter>
          </Card>
          <div className="relative z-10 text-white">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 drop-shadow-md">
              Услуга домофона
            </h1>
            <p className="text-lg sm:text-xl font-medium drop-shadow-sm">
              Современные решения для безопасности вашего дома
            </p>
          </div>
        </Card>
      </motion.div>

      {/* 2. Преимущества домофона */}

      <Advantages title="Преимущества" items={advantagesData} />

      {/* 3. Дополнительные товары */}
      <motion.div
        ref={ref3}
        variants={containerVariants}
        initial="hidden"
        animate={inView3 ? "visible" : "hidden"}
        className="mb-12 mt-12"
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          Дополнительные товары
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card shadow="md" radius="lg" className="p-6">
            <FaKey size={48} className="mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-center mb-2">
              Ключи для домофона
            </h3>
            <p className="text-default-600 dark:text-default-400 text-center">
              Надежные ключи для управления доступом.
            </p>
            <CardFooter className="flex justify-center mt-4">
              <Button color="primary" variant="shadow" size="md">
                Подробнее
              </Button>
            </CardFooter>
          </Card>
          <Card shadow="md" radius="lg" className="p-6">
            <FaDesktop size={48} className="mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-center mb-2">
              Мониторы для домофона
            </h3>
            <p className="text-default-600 dark:text-default-400 text-center">
              Видеомониторы для удобного контроля входа.
            </p>
            <CardFooter className="flex justify-center mt-4">
              <Button color="primary" variant="shadow" size="md">
                Подробнее
              </Button>
            </CardFooter>
          </Card>
        </div>
      </motion.div>

      <motion.div className="mb-12">
        <div className="md:py-6 p-6 flex flex-col md:flex-row justify-between gap-10">
          {/* Левая часть (текст и кнопка) */}
          <div className="w-full md:w-1/2 flex flex-col justify-center items-start">
            <h3 className="text-3xl font-bold mb-4">
              Открывайте двери одним касанием —
              <br />
              где бы вы ни находились
            </h3>
            <p className="mt-4">
              Умный домофон позволяет видеть, кто пришел к вам в дверь,
              разговаривать с посетителями и открывать дверь удаленно через
              смартфон. Встроенные камеры высокого разрешения и ночное видение
              обеспечивают круглосуточную защиту вашего дома.
            </p>
            <div className="flex flex-wrap items-center justify-start py-5 gap-5 mb-5">
              <div className="flex items-center gap-3 w-full md:w-5/12">
                <FaUnlockAlt size={30} />
                <span className="text-lg font-medium">
                  Доступ через смартфон
                </span>
              </div>
              <div className="flex items-center gap-3 w-full md:w-5/12">
                <FaMicrophone size={30} />
                <span className="text-lg font-medium">
                  Связь с посетителями
                </span>
              </div>
              <div className="flex items-center gap-3 w-full md:w-5/12">
                <FaVideo size={30} />
                <span className="text-lg font-medium">
                  Запись видеонаблюдения
                </span>
              </div>
              <div className="flex items-center gap-3 w-full md:w-5/12">
                <FaLock size={30} />
                <span className="text-lg font-medium">Надежная защита</span>
              </div>
            </div>
            <Button
              color="primary"
              className="w-full md:w-72"
              variant="shadow"
              onPress={() =>
                window.open("https://domofon.galsnet.ru/", "_blank")
              }
            >
              Перейти
            </Button>
          </div>

          {/* Правая часть (изображение) */}
          <div className="w-full md:block hidden sm:w-1/2 mt-6 sm:mt-0">
            <Image
              src="https://heroui.com/images/hero-card-complete.jpeg"
              alt="Hero Card"
              className="w-full h-auto object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </motion.div>

      {/* 4. Часто задаваемые вопросы (аккордеон) */}
      <motion.div
        className="mb-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          Часто задаваемые вопросы
        </h2>

        <Accordion variant="splitted">
          {[
            {
              question: "Как подключить домофон?",
              answer:
                "Для подключения домофона свяжитесь с нашими специалистами. Мы поможем вам выбрать подходящее решение.",
            },
            {
              question: "Сколько стоит установка?",
              answer:
                "Стоимость установки зависит от выбранной модели домофона. Оставьте заявку для точного расчета.",
            },
            {
              question: "Есть ли гарантия?",
              answer:
                "Да, мы предоставляем гарантию на все установленные домофоны и дополнительное оборудование.",
            },
          ].map(({ question, answer }, index) => (
            <AccordionItem
              className="mb-2"
              key={index}
              title={<h2 className="text-xl">{question}</h2>}
              value={`item-${index}`}
            >
              <p className="text-default-600 py-2">{answer}</p>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  );
};

export default Intercom;
