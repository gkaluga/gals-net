import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Button,
  Input,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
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
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Заголовок страницы */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-4xl sm:text-4xl font-bold mb-4">Услуга домофона</h1>
        <p className="text-lg sm:text-xl text-default-600 dark:text-default-400">
          Современные решения для безопасности вашего дома
        </p>
      </motion.div>

      {/* 1. Форма для заявки */}
      <motion.div
        ref={ref1}
        variants={containerVariants}
        initial="hidden"
        animate={inView1 ? "visible" : "hidden"}
        className="mb-12"
      >
        <Card shadow="md" radius="lg" className="p-6">
          <CardHeader>
            <h2 className="text-2xl font-semibold text-center">
              Оставить заявку
            </h2>
          </CardHeader>
          <CardBody>
            <form className="space-y-4">
              <Input label="Имя" placeholder="Введите ваше имя" />
              <Input
                label="Телефон"
                placeholder="Введите ваш номер телефона"
                type="tel"
              />
              <Input
                label="Email"
                placeholder="Введите ваш email"
                type="email"
              />
              <Dropdown>
                <DropdownTrigger>
                  <Button variant="bordered" className="w-full">
                    Выберите тип домофона
                  </Button>
                </DropdownTrigger>
                <DropdownMenu aria-label="Выбор типа домофона">
                  <DropdownItem key="basic">Базовый домофон</DropdownItem>
                  <DropdownItem key="video">Видеодомофон</DropdownItem>
                  <DropdownItem key="smart">Умный домофон</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </form>
          </CardBody>
          <CardFooter className="flex justify-center">
            <Button color="primary" className="w-full" size="md">
              Отправить заявку
            </Button>
          </CardFooter>
        </Card>
      </motion.div>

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
            <motion.div key={index} variants={itemVariants}>
              <Card
                shadow="md"
                radius="lg"
                className="p-4 flex flex-col h-full items-center"
              >
                <Icon size={32} className="text-primary mb-2" />
                <p className="text-default-600 dark:text-default-400 text-center">
                  {text}
                </p>
              </Card>
            </motion.div>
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
            <FaKey size={48} className="text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-center mb-2">
              Ключи для домофона
            </h3>
            <p className="text-default-600 dark:text-default-400 text-center">
              Надежные ключи для управления доступом.
            </p>
            <CardFooter className="flex justify-center mt-4">
              <Button color="primary" variant="bordered" size="sm">
                Подробнее
              </Button>
            </CardFooter>
          </Card>
          <Card shadow="md" radius="lg" className="p-6">
            <FaDesktop size={48} className="text-primary mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-center mb-2">
              Мониторы для домофона
            </h3>
            <p className="text-default-600 dark:text-default-400 text-center">
              Видеомониторы для удобного контроля входа.
            </p>
            <CardFooter className="flex justify-center mt-4">
              <Button color="primary" variant="bordered" size="sm">
                Подробнее
              </Button>
            </CardFooter>
          </Card>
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
            <AccordionItem key={index} title={question} value={`item-${index}`}>
              {answer}
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  );
};

export default Intercom;
