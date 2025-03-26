import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Image,
  Button,
} from "@heroui/react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useNavigate } from "react-router";

interface NewsItem {
  id: number;
  title: string;
  description: string;
  date: string;
  image: string;
}

const News = () => {
  const [refNews, inViewNews] = useInView({
    triggerOnce: true, // Анимация сработает только один раз
    threshold: 0.2, // Элемент считается видимым, когда 20% его содержимого входит в viewport
  });

  const newsData: NewsItem[] = [
    {
      id: 1,
      title: "Запуск нового тарифа для домашних пользователей",
      description:
        "Мы рады объявить о запуске нового тарифа, который обеспечит высочайшую скорость интернета для всей вашей семьи.",
      date: "2023-10-15",
      image: "https://heroui.com/images/hero-card-complete.jpeg",
    },
    {
      id: 2,
      title: "Обновление оборудования в городе",
      description:
        "В рамках модернизации сети мы обновили оборудование в центральных районах города.",
      date: "2023-10-10",
      image: "https://heroui.com/images/hero-card-complete.jpeg",
    },
    {
      id: 3,
      title: "Новый офис обслуживания клиентов",
      description:
        "Открылся новый офис обслуживания клиентов, где вы можете получить консультацию и поддержку.",
      date: "2023-10-05",
      image: "https://heroui.com/images/hero-card-complete.jpeg",
    },
    {
      id: 4,
      title: "Новый офис обслуживания клиентов",
      description:
        "Открылся новый офис обслуживания клиентов, где вы можете получить консультацию и поддержку.",
      date: "2023-10-05",
      image: "https://heroui.com/images/hero-card-complete.jpeg",
    },
    {
      id: 5,
      title: "Новый офис обслуживания клиентов",
      description:
        "Открылся новый офис обслуживания клиентов, где вы можете получить консультацию и поддержку.",
      date: "2023-10-05",
      image: "https://heroui.com/images/hero-card-complete.jpeg",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2, // Задержка между появлением карточек
      },
    },
  };

  // Сортировка новостей по дате (от новой к старой)
  const sortedNewsData = [...newsData].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Берем только последние 3 новости
  const latestNews = sortedNewsData.slice(0, 3);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 }, // Начальное состояние
    visible: { opacity: 1, y: 0 }, // Конечное состояние
  };
  const navigate = useNavigate();

  return (
    <motion.div
      ref={refNews} // Привязываем ref к контейнеру
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-14"
      variants={containerVariants}
      initial="hidden" // Начальное состояние анимации
      animate={inViewNews ? "visible" : "hidden"} // Анимация срабатывает только при видимости
    >
      {latestNews.map((news) => (
        <motion.div key={news.id} variants={itemVariants}>
          <Card
            className="transition-transform scale-95 hover:scale-100 sm:hover:scale-101"
            shadow="md"
            radius="lg"
          >
            {/* Изображение */}
            <CardHeader className="p-0">
              <Image
                removeWrapper
                alt="Acme Creators"
                className="w-full h-auto object-cover rounded-none"
                src={news.image}
              />
            </CardHeader>

            {/* Основной контент */}
            <CardBody className="min-h-[120px]">
              <h2 className="text-xl font-semibold mb-2 h-14 line-clamp-2">
                {news.title}
              </h2>
              <p
                className="text-default-500 dark:text-default-400 h-20 line-clamp-3"
                title={news.description}
              >
                {news.description}
              </p>
            </CardBody>

            {/* Подвал карточки */}
            <CardFooter className="flex justify-between items-center">
              <span className="text-sm text-default-400">
                {new Date(news.date).toLocaleDateString("ru-RU", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <Button onPress={() => navigate(`/news/${news.id}`)} aria-label="Читать далее" color="primary" variant="shadow" size="md">
                Читать далее
              </Button>
            </CardFooter>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default News;