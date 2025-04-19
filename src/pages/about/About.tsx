import { motion } from "framer-motion";
import { Card, CardHeader, CardBody } from "@heroui/react";
import { FaSignal } from "react-icons/fa6";
import { LuBlocks } from "react-icons/lu";
import { RiMoneyDollarBoxLine } from "react-icons/ri";
import {
  FaWifi,
  FaNetworkWired,
  FaBroadcastTower,
  FaServer,
} from "react-icons/fa";
import { useEffect, useState } from "react";

const About = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const checkTheme = () => {
    const isDark = document.documentElement.classList.contains("dark");
    setIsDarkMode(isDark);
  };

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    checkTheme();
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
      {/* Заголовок страницы */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col md:flex-row items-center mb-10"
      >
        <Card className="w-full p-12 flex items-center flex-col">
          <div className="md:w-2/3 md:pl-8">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4 text-center ">
              О компании ГАЛС
            </h1>
            <p className="text-lg sm:text-xl text-default-600 dark:text-default-400 text-center mb-4">
              Универсальный оператор связи с индивидуальным подходом
            </p>
            <p className="text-default-600 dark:text-default-400 leading-relaxed text-center ">
              Оператор связи ГАЛС – универсальная александровская
              телекоммуникационная компания, специализирующаяся на оказании
              различных услуг связи корпоративным и частным клиентам.
            </p>
          </div>
        </Card>
      </motion.div>

      {/* Блок с преимуществами */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
      >
        <Card shadow="md" radius="lg" className="p-6">
          <CardHeader className="py-1">
            <h3 className="text-xl flex items-center gap-3 font-semibold">
              <FaSignal />
              Высокое качество связи
            </h3>
          </CardHeader>
          <CardBody>
            <p className="text-default-600 dark:text-default-400">
              Мы гарантируем стабильное соединение и высокую скорость передачи
              данных.
            </p>
          </CardBody>
        </Card>

        <Card shadow="md" radius="lg" className="p-6">
          <CardHeader className="py-1">
            <h3 className="text-xl flex items-center gap-3 font-semibold">
              <LuBlocks />
              Широкий спектр услуг
            </h3>
          </CardHeader>
          <CardBody>
            <p className="text-default-600 dark:text-default-400">
              От подключения к интернету до построения корпоративных сетей.
            </p>
          </CardBody>
        </Card>

        <Card shadow="md" radius="lg" className="p-6">
          <CardHeader className="py-1">
            <h3 className="text-xl flex items-center gap-3 font-semibold">
              <RiMoneyDollarBoxLine />
              Доступные цены
            </h3>
          </CardHeader>
          <CardBody>
            <p className="text-default-600 dark:text-default-400">
              Индивидуальный подход позволяет снизить расходы клиентов в 2–4
              раза.
            </p>
          </CardBody>
        </Card>
      </motion.div>

      {/* Основные услуги компании */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12"
      >
        <h2 className="text-3xl font-bold text-center mb-6">Наши услуги</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10 mb-12">
          <Card className="p-8 flex flex-col justify-center items-center text-center">
            <FaWifi size={70} />
            <h2 className="text-xl flex items-center gap-3 font-semibold mt-5 max-w-72">
              Подключение к сети Интернет по коммутируемым и выделенным линиям.
            </h2>
          </Card>
          <Card className="p-8 flex flex-col justify-center items-center text-center">
            <FaNetworkWired size={70} />
            <h2 className="text-xl flex items-center gap-3 font-semibold mt-5 max-w-72">
              Построение корпоративных сетей (физических и виртуальных).
            </h2>
          </Card>
          <Card className="p-8 flex flex-col justify-center items-center text-center">
            <FaBroadcastTower size={70} />
            <h2 className="text-xl flex items-center gap-3 font-semibold mt-5 max-w-72">
              Предоставление услуг передачи данных.
            </h2>
          </Card>
          <Card className="p-8 flex flex-col justify-center items-center text-center">
            <FaServer size={70} />
            <h2 className="text-xl flex items-center gap-3 font-semibold mt-5 max-w-72">
              Colocation (размещение серверов заказчиков в технической зоне
              компании).
            </h2>
          </Card>
        </div>
      </motion.div>

      {/* Карта с меткой на офис */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-12 flex gap-10 md:flex-row flex-col justify-between items-center"
      >
        {isDarkMode ? (
          <iframe
            src="https://yandex.ru/map-widget/v1/?um=constructor%3A5436102a9a4680d4c4e99a9c060ec2830a39778e1c599506ffbf16fe974825fa&amp;source=constructor&amp;theme=dark"
            width="100%"
            height="395"
            className="rounded-lg"
          ></iframe>
        ) : (
          <iframe
            src="https://yandex.ru/map-widget/v1/?um=constructor%3A5436102a9a4680d4c4e99a9c060ec2830a39778e1c599506ffbf16fe974825fa&amp;source=constructor"
            width="100%"
            height="395"
            className="rounded-lg"
          ></iframe>
        )}

        {/* <div className="flex w-1/2 justify-center mb-6 md:mb-0">
          <img
            src="/public/office.jpg"
            alt="Офис ГАЛС"
            className="w-full h-auto rounded-lg"
          />
        </div> */}
      </motion.div>
    </div>
  );
};

export default About;
