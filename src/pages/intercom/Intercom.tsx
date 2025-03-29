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

const Intercom = () => {
  const [ref1, inView1] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref2, inView2] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.2 });

  // Анимация появления элементов
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, scale: [0, 1.3, 1], rotate: [0, -5, 5, 0] },
  };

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
          className="relative overflow-hidden rounded-xl shadow-lg p-12 h-[400px] flex flex-row items-center justify-between sm:h-[500px] bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://heroui.com/images/hero-card-complete.jpeg)",
          }}
        >
          {/* Затемнение фона */}
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>

          {/* Контент карточки */}
          <Card shadow="md" radius="lg" className="p-6 w-1/2 ">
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

      {/* 1. Форма для заявки */}
      <motion.div
        ref={ref1}
        variants={containerVariants}
        initial="hidden"
        animate={inView1 ? "visible" : "hidden"}
        className="mb-12"
      ></motion.div>

      {/* 2. Преимущества домофона */}
      <motion.div
        ref={ref2}
        variants={containerVariants}
        initial="hidden"
        animate={inView2 ? "visible" : "hidden"}
        className="mb-12"
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          Преимущества домофона
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: FaUnlockAlt,
              text: "Удобное управление доступом через смартфон",
            },
            { icon: FaMicrophone, text: "Двусторонняя связь с посетителями" },
            { icon: FaVideo, text: "Видеонаблюдение в высоком разрешении" },
            { icon: FaLock, text: "Надежная защита от взломов" },
          ].map(({ icon: Icon, text }, index) => (
            <div className="p-10 flex flex-col gap-5 h-full items-center">
              <motion.div
                key={index}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                variants={itemVariants}
              >
                <Icon size={50} className="mb-2" />
              </motion.div>
              <p className=" text-center">{text}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* 3. Дополнительные товары */}
      <motion.div
        ref={ref3}
        variants={containerVariants}
        initial="hidden"
        animate={inView3 ? "visible" : "hidden"}
        className="mb-12"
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
              <Button color="primary" variant="shadow" size="sm">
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
              <Button color="primary" variant="shadow" size="sm">
                Подробнее
              </Button>
            </CardFooter>
          </Card>
        </div>
      </motion.div>

      <motion.div className="mb-12">
        <div className="p-6 flex justify-between gap-10">
          <div className="w-1/2 flex flex-col gap-3">
            <h3 className="text-3xl font-bold ">
              Открывайте двери одним касанием — <br/>где бы вы ни находились
            </h3>
            <p className="mt-4">
              Умный домофон позволяет видеть, кто пришел к вам в дверь,
              разговаривать с посетителями и открывать дверь удаленно через
              смартфон. Встроенные камеры высокого разрешения и ночное видение
              обеспечивают круглосуточную защиту вашего дома.
            </p>
            <div className="flex flex-row flex-wrap items-center justify-between py-5 gap-5 mb-5">
              <div className="flex items-center sm:justify-normal justify-center gap-3 w-6/12">
                <FaUnlockAlt size={30} />
                <span className="text-lg font-medium">
                  Доступ через смартфон
                </span>
              </div>
              <div className="flex items-center sm:justify-normal justify-center gap-3 w-5/12">
                <FaMicrophone size={30} />
                <span className="text-lg font-medium">
                  Связь с посетителями
                </span>
              </div>
              <div className="flex items-center sm:justify-normal justify-center gap-3 w-5/12">
                <FaVideo size={30} />
                <span className="text-lg font-medium">
                  Запись видеонаблюдения
                </span>
              </div>
              <div className="flex items-center sm:justify-normal justify-center gap-3 w-5/12">
                <FaLock size={30} />
                <span className="text-lg font-medium">Надежная защита</span>
              </div>
            </div>
            <Button color="primary" variant="shadow" onPress={() => window.open("https://domofon.galsnet.ru/", "_blank")}>Перейти</Button>
          </div>
          <div className="w-1/2">
            <Image
              src="https://heroui.com/images/hero-card-complete.jpeg"
              alt="Hero Card"
              className="object-cover"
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
              key={index}
              title={<h2 className="text-xl">{question}</h2>}
              value={`item-${index}`}
            >
              <p className="text-default-600">{answer}</p>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  );
};

export default Intercom;
