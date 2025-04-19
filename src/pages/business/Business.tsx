import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Accordion,
  AccordionItem,
  Button,
  Card,
  CardBody,
  Input,
} from "@heroui/react";
import Advantages from "../../components/GeneralsComponents/Advantages/Advantages";
import { FaPeopleLine } from "react-icons/fa6";
import { TbPlugConnected } from "react-icons/tb";
import { PiHeadsetFill } from "react-icons/pi";
import { GoGraph } from "react-icons/go";
import { useEffect, useRef } from "react";

const Business = () => {
  const [ref3, inView3] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref4, inView4] = useInView({ triggerOnce: true, threshold: 0.2 });
  const [ref5, inView5] = useInView({ triggerOnce: true, threshold: 0.2 });
  const myRef = useRef<any>(null);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, []);

  const roadmapSteps = [
    {
      id: 1,
      icon: FaPeopleLine,
      title: "Консультация",
      description:
        "Мы проводим детальную консультацию для выявления ваших потребностей.",
    },
    {
      id: 2,
      icon: TbPlugConnected,
      title: "Подключение",
      description: "Настройка и подключение услуг в кратчайшие сроки.",
    },
    {
      id: 3,
      icon: PiHeadsetFill,
      title: "Техническая поддержка",
      description: "Постоянная поддержка и мониторинг работы оборудования.",
    },
    {
      id: 4,
      icon: GoGraph,
      title: "Оптимизация",
      description: "Анализ и оптимизация решений для повышения эффективности.",
    },
  ];

  const scrollToForm = () => {
    myRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <div style={{ maxWidth: "1400px" }} className="py-10 mx-auto">
      {/* Заголовок страницы */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative h-[300px] sm:h-[400px] rounded-3xl overflow-hidden mb-1 bg-gradient-to-r from-primary-500 to-primary-700"
      >
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white">
          <h1 className="text-4xl sm:text-5xl font-bold text-center mb-4">
            Решения для вашего бизнеса
          </h1>
          <p className="text-lg sm:text-xl text-center mb-6">
            Мы предлагаем надежные телекоммуникационные решения для
            корпоративных клиентов.
          </p>
          <Button
            onPress={() => scrollToForm()}
            variant="shadow"
            size="lg"
            className="text-primary-700 hover:text-primary-900 bg-white"
          >
            Оставить заявку
          </Button>
        </div>
      </motion.div>

      <div className="relative flex flex-col items-center">
        <motion.div
          ref={ref4}
          initial={{ opacity: 0, y: 20 }}
          animate={inView4 ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, staggerChildren: 0.2 }}
          className="w-full"
        >
          {roadmapSteps.map(({ icon: Icon, ...step }, index) => (
            <div key={index} className={`w-full roadmap-card relative flex`}>
              <div className="w-full px-5">
                <div className="dot-parent" />
                <Card className="h-48" shadow="md" radius="lg">
                  <CardBody className="flex flex-col justify-center items-center">
                    <Icon size={50} />
                    <h3 className="text-xl font-semibold text-center">
                      {step.title}
                    </h3>
                    <p className="text-default-600 dark:text-default-400 text-center mt-2">
                      {step.description}
                    </p>
                  </CardBody>
                </Card>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Форма обратной связи */}
      <motion.div
        ref={ref3}
        initial={{ opacity: 0, y: 20 }}
        animate={inView3 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <Card ref={myRef} className="p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold text-center mb-6">
            Оставить заявку
          </h2>
          <form className="space-y-4">
            <Input
              variant="underlined"
              size="lg"
              label="Имя"
              placeholder="Введите ваше имя"
            />
            <Input
              variant="underlined"
              size="lg"
              label="Компания"
              placeholder="Название вашей компании"
            />
            <Input
              variant="underlined"
              size="lg"
              label="Телефон"
              placeholder="Введите номер телефона"
              type="tel"
            />
            <Input
              variant="underlined"
              size="lg"
              label="Email"
              placeholder="Введите email"
              type="email"
            />
            <Button
              color="primary"
              variant="shadow"
              size="md"
              className="w-full"
            >
              Отправить заявку
            </Button>
          </form>
        </Card>
      </motion.div>

      <Advantages title="Наши преимущества" items={roadmapSteps} />

      <motion.div
        ref={ref5}
        initial={{ opacity: 0, y: 20 }}
        animate={inView5 ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mt-20"
      >
        <h2 className="text-3xl font-bold text-center mb-6">
          Часто задаваемые вопросы
        </h2>

        <Accordion className="mt-10" variant="splitted">
          {[
            {
              question: "Как подключить интернет для бизнеса?",
              answer:
                "Оставьте заявку на сайте или свяжитесь с нашими специалистами. Мы предложим оптимальное решение с учетом ваших потребностей и масштаба бизнеса.",
            },
            {
              question: "Какие тарифы доступны для корпоративных клиентов?",
              answer:
                "Мы предлагаем гибкие тарифные планы, включающие высокоскоростной интернет, IP-телефонию и облачные сервисы. Точные условия зависят от ваших задач.",
            },
            {
              question: "Как быстро можно подключить услуги?",
              answer:
                "Сроки подключения зависят от выбранного пакета услуг и вашего местоположения. В среднем подключение занимает от 1 до 3 рабочих дней.",
            },
          ].map(({ question, answer }, index) => (
            <AccordionItem
              className="mb-2"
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

export default Business;
