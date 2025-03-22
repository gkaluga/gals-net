import { Accordion, AccordionItem, Link } from "@heroui/react";
import { motion  } from "framer-motion";
import { useInView } from "react-intersection-observer";

const News = () => {
  const [refNews, inViewNews] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <motion.div
      ref={refNews}
      initial={{ opacity: 0, y: 50 }}
      animate={inViewNews ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="py-10 flex items-center flex-col">
        <h2 className="text-4xl font-bold mb-5">Новости</h2>
        <Accordion selectionMode="multiple" variant="splitted">
          <AccordionItem
            key="1"
            aria-label="Accordion 1"
            title="Новость про интернет"
            subtitle="Про интернет"
          >
            текст текст текст текст тексттекст текст текст текст текст текст текст
          </AccordionItem>
          <AccordionItem
            key="2"
            aria-label="Accordion 2"
            title="Новость про домофон"
            subtitle="Про домофон"
          >
            текст текст текст текст тексттекст текст текст текст текст текст текст
          </AccordionItem>
          <AccordionItem
            key="3"
            aria-label="Accordion 3"
            title="Новость про телевидение"
            subtitle="Про телевидение"
          >
            текст текст текст текст тексттекст текст текст текст текст текст текст
          </AccordionItem>
        </Accordion>
        <Link className="mt-5" isExternal showAnchorIcon href="#">
          Перейти ко всем новостям
        </Link>
      </div>
    </motion.div>
  );
};

export default News;