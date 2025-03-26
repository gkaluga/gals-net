import React, { useEffect, useState } from "react";
import { Button, Divider } from "@heroui/react";
import { motion } from "framer-motion";
import News from "../../components/News/News";
import { useNavigate } from "react-router";

// Определяем интерфейс для новостей
interface NewsItem {
  id: number;
  title: string;
  description: string;
  date: string;
  image: string;
}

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

// Сортировка новостей по дате (от новой к старой)
const sortedNewsData = [...newsData].sort(
  (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
);

const NewsPage: React.FC = () => {
  // Состояние для текущей страницы
  const [currentPage, setCurrentPage] = useState(1);
  const newsPerPage = 3; // Количество новостей на странице

  // Вычисляем индексы для текущей страницы
  const indexOfLastNews = currentPage * newsPerPage;
  const indexOfFirstNews = indexOfLastNews - newsPerPage;
  const currentNews = sortedNewsData.slice(indexOfFirstNews, indexOfLastNews);

  // Обработчик изменения страницы
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  return (
    <div className="my-0 mx-auto sm:my-10 max-w-7xl">
      {/* Заголовок страницы */}
      <h1 className="text-4xl font-bold text-center mb-10 mt-10">
        Последние новости
      </h1>

      {/* Сетка карточек новостей */}
      <News />

      {/* Разделитель */}
      <Divider className="my-10" />

      {/* Список всех новостей */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold text-center mb-6">Все новости</h2>

        {/* Пагинация */}
        <div className="flex justify-center mt-6 mb-6 space-x-2">
          {Array.from({
            length: Math.ceil(sortedNewsData.length / newsPerPage),
          }).map((_, index) => (
            <button
              aria-label={`Перейти на страницу ${index + 1}`}
              key={index + 1}
              className={`px-4 py-2 rounded-md ${
                currentPage === index + 1
                  ? "bg-primary text-white"
                  : "bg-white dark:bg-default-100/50 text-default-900 dark:text-gray-400"
              } transition-colors`}
              onClick={() => paginate(index + 1)}
            >
              {index + 1}
            </button>
          ))}
        </div>

        {/* Анимированный список новостей */}
        <motion.ul
          className="space-y-6"
          key={currentPage} // Ключ изменяется при переключении страницы
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: {
              opacity: 1,
              y: 0,
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {currentNews.map((news) => (
            <motion.li
              key={news.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="p-4 bg-white dark:bg-default-100/50 rounded-lg shadow-md transition-transform hover:scale-[1.02]"
            >
              {/* Заголовок и дата */}
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg w-2/3 font-semibold">{news.title}</h3>
                <span className="text-sm text-default-400">
                  {new Date(news.date).toLocaleDateString("ru-RU", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
              </div>

              {/* Описание */}
              <p
                className="text-default-600 dark:text-default-400 line-clamp-3 mb-4"
                title={news.description}
              >
                {news.description}
              </p>

              {/* Кнопка для перехода */}
              <div className="flex justify-end">
                <Button
                  onPress={() => navigate(`/news/${news.id}`)}
                  color="primary"
                  variant="shadow"
                  size="md"
                >
                  Читать новость
                </Button>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </motion.div>
    </div>
  );
};

export default NewsPage;
