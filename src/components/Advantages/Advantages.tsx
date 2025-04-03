import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

// Типизация для элемента массива данных
interface AdvantageItem {
  id: number;
  icon: React.ElementType;
  title: string;
  description?: string;
}

// Типизация для props компонента
interface AdvantagesProps {
  title: string;
  items: AdvantageItem[];
}

const Advantages: React.FC<AdvantagesProps> = ({ title, items }) => {
  const { ref, inView } = useInView({
    threshold: 0.2,
  });

  return (
    <div className="py-10 flex items-center flex-col">
      {/* Заголовок */}
      <h1 className="text-3xl font-bold">{title}</h1>

      {/* Блок с преимуществами */}
      <div ref={ref} className="mt-12 flex flex-wrap justify-center gap-20">
        {items.map(({ id, icon: Icon, title: itemTitle, description }, index) => (
          <div key={id} className="flex flex-col items-center gap-3 w-72">
            {/* Анимированная иконка */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={
                inView
                  ? { opacity: 1, scale: [0, 1.3, 1], rotate: [0, -5, 5, 0] }
                  : { opacity: 0, scale: 0 }
              }
              exit={{ opacity: 0, scale: 0 }}
              transition={{ duration: 0.6 + index * 0.2, ease: "easeInOut" }}
            >
              <Icon size={50} />
            </motion.div>

            {/* Название преимущества */}
            <span className="text-lg font-medium text-center">{itemTitle}</span>

            {/* Описание преимущества */}
            <span className="text-sm font-medium text-center">{description}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Advantages;