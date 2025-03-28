import { BsSpeedometer2 } from "react-icons/bs";
import { FaShieldAlt } from "react-icons/fa";
import { TbHeadset } from "react-icons/tb";
import { RiMoneyDollarBoxFill } from "react-icons/ri";

import { useInView } from "react-intersection-observer";
import { motion } from "framer-motion";

const Advantages = () => {
  const { ref, inView } = useInView({
    threshold: 0.2,
  });

  return (
    <div className="py-10 flex items-center flex-col">
      <h1 className="text-4xl font-bold">Преимущества</h1>
      <div ref={ref} className="mt-16 flex flex-wrap justify-center gap-20">
        <div className="flex flex-col items-center gap-3 w-72">
          <motion.div
            key="icon"
            initial={{ opacity: 0, scale: 0 }}
            animate={
              inView
                ? { opacity: 1, scale: [0, 1.3, 1], rotate: [0, -5, 5, 0] }
                : { opacity: 0, scale: 0 }
            }
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            <BsSpeedometer2 size={70} />
          </motion.div>
          <span className="text-lg font-medium">
            Высокая скорость интернета
          </span>
          <span className="text-sm font-medium text-center">
            Для работы и отдыха на всех устройствах в доме даже при большой
            нагрузке
          </span>
        </div>
        <div className="flex flex-col items-center gap-3 w-72">
          <motion.div
            key="icon"
            initial={{ opacity: 0, scale: 0 }}
            animate={
              inView
                ? { opacity: 1, scale: [0, 1.3, 1], rotate: [0, -5, 5, 0] }
                : { opacity: 0, scale: 0 }
            }
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          >
            <FaShieldAlt size={70} />
          </motion.div>

          <span className="text-lg font-medium">Надежная защита данных</span>
          <span className="text-sm font-medium text-center">
            Для работы и отдыха на всех устройствах в доме даже при большой
            нагрузке
          </span>
        </div>
        <div className="flex flex-col items-center gap-3 w-72">
          <motion.div
            key="icon"
            initial={{ opacity: 0, scale: 0 }}
            animate={
              inView
                ? { opacity: 1, scale: [0, 1.3, 1], rotate: [0, -5, 5, 0] }
                : { opacity: 0, scale: 0 }
            }
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            <TbHeadset size={70} />
          </motion.div>

          <span className="text-lg font-medium">Круглосуточная поддержка</span>
          <span className="text-sm font-medium text-center">
            Для работы и отдыха на всех устройствах в доме даже при большой
            нагрузке
          </span>
        </div>
        <div className="flex flex-col items-center gap-3 w-72">
          <motion.div
            key="icon"
            initial={{ opacity: 0, scale: 0 }}
            animate={
              inView
                ? { opacity: 1, scale: [0, 1.3, 1], rotate: [0, -5, 5, 0] }
                : { opacity: 0, scale: 0 }
            }
            exit={{ opacity: 0, scale: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          >
            <RiMoneyDollarBoxFill size={70} />
          </motion.div>
          <span className="text-lg font-medium">Доступные цены</span>
          <span className="text-sm font-medium text-center">
            Для работы и отдыха на всех устройствах в доме даже при большой
            нагрузке
          </span>
        </div>
      </div>
    </div>
  );
};

export default Advantages;
