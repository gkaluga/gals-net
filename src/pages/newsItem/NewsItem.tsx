import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import { motion } from "framer-motion";
import { FaCalendarAlt } from "react-icons/fa";
import { Card, CardBody, Button, Image } from "@heroui/react";
import NotFound from "../notFound/NotFound";

interface NewsItem {
  id: number;
  title: string;
  description: string;
  date: string;
  image: string;
}

const NewsItem = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const newsData: NewsItem[] = [
    {
      id: 1,
      title: "Запуск нового тарифа для домашних пользователей",
      description:
        "Мы рады Мы рады объявить о запуске нового тарифаМы рады объявить о запуске нового тарифаМы рады объявить о запуске нового тарифаМы рады объявить о запуске нового тарифа объявить о запуске нового тарифа, который обеспечит высочайшую скорость интернета для всей вашей семьи.",
      date: "2023-10-15",
      image: "https://heroui.com/images/hero-card-complete.jpeg",
    },
    {
      id: 2,
      title: "Обновление оборудования в городе",
      description:
        "Мы рады объявить о запуске нового тарифа, который обеспечит высочайшую скорость интернета для всей вашей семьи.",
      date: "2023-10-10",
      image: "https://heroui.com/images/hero-card-complete.jpeg",
    },
    {
      id: 3,
      title: "Новый офис обслуживания клиентов",
      description:
        "Мы рады объявить о запуске нового тарифа, который обеспечит высочайшую скорость интернета для всей вашей семьи.",
      date: "2023-10-05",
      image: "https://heroui.com/images/hero-card-complete.jpeg",
    },
    {
      id: 4,
      title: "Новый офис обслуживания клиентов",
      description:
        "Мы рады объявить о запуске нового тарифа, который обеспечит высочайшую скорость интернета для всей вашей семьи.",
      date: "2023-10-05",
      image: "https://heroui.com/images/hero-card-complete.jpeg",
    },
    {
      id: 5,
      title: "Новый офис обслуживания клиентов",
      description:
        "Мы  рады объявить о запуске нового тарифа,Мы рады объявить о запуске нового тарифаМы рады объявить о запуске нового тарифаМы рады объявить о запуске нового тарифа который обеспечит высочайшую скорость интернета для всей вашей семьи.",
      date: "2023-10-05",
      image: "https://heroui.com/images/hero-card-complete.jpeg",
    },
  ];

  const news = newsData.find((news) => news.id === Number(id));

  if (!news) {
    return <NotFound />;
  }

  return (
    <div className="py-10 px-4 sm:px-6 lg:px-8 max-w-[1400px] mx-auto">
      {/* Заголовок и дата */}
      <motion.div
        initial="hidden"
        animate="visible" // Анимация срабатывает сразу
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">{news.title}</h1>
        <p className="flex items-center justify-center text-default-600 dark:text-default-400 gap-2">
          <FaCalendarAlt size={16} />
          {new Date(news.date).toLocaleDateString("ru-RU", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </p>
      </motion.div>

      {/* Изображение новости */}
      <motion.div
        initial="hidden"
        animate="visible" // Анимация срабатывает сразу
        variants={{
          hidden: { opacity: 0, scale: 0.9 },
          visible: { opacity: 1, scale: 1 },
        }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mb-8 flex justify-center"
      >
        <Image
          src={news.image}
          alt={news.title}
          radius="lg"
          isBlurred
          className="w-full h-auto "
        />
      </motion.div>

      {/* Описание новости */}
      <Card shadow="md" radius="lg" className="p-4">
        <CardBody>
          <motion.div
            initial="hidden"
            animate="visible" // Анимация срабатывает сразу
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <p className="text-default-600 dark:text-default-400">
              {news.description}
            </p>
          </motion.div>
        </CardBody>
      </Card>

      {/* Кнопка "Вернуться к новостям" */}
      <motion.div
        initial="hidden"
        animate="visible" // Анимация срабатывает сразу
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="flex justify-center mt-8"
      >
        <Button
          onPress={() => navigate("/news")}
          color="primary"
          variant="shadow"
          size="md"
        >
          Вернуться к новостям
        </Button>
      </motion.div>
    </div>
  );
};

export default NewsItem;
