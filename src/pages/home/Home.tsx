import Slider from "../../components/Slider/Slider";
import {
  Accordion,
  AccordionItem,
  Alert,
  Button,
  Image,
  Link,
} from "@heroui/react";
import {
  RiSpeedUpFill,
  RiShieldKeyholeLine,
  RiMoneyDollarBoxLine,
} from "react-icons/ri";
import { GiWhirlwind, GiWindSlap } from "react-icons/gi";
import { MdOutlineHeadsetMic } from "react-icons/md";
import Advantages from "../../components/Advantages/Advantages";
import Tariff from "../../components/Tariff/Tariff";

const Home = () => {
  return (
    <div style={{ maxWidth: "1400px", margin: "50px auto" }}>
      <Slider />
      <div className="flex items-center justify-center w-full mt-10">
        <Alert
          color="warning"
          description="Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. "
          title="Уведомение о важных технических работах"
          variant="faded"
        />
      </div>

      <div className="py-10 flex gap-32 justify-between items-center">
        <div className="w-1/2">
          <Image
            isBlurred
            src="https://heroui.com/images/hero-card-complete.jpeg"
          />
        </div>
        <div className="w-1/2">
          <h2 className="text-4xl font-bold mb-5">
            Кнопка для быстрого подключения
          </h2>
          <p className="mb-5">
            Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam
            nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam
            erat, sed diam voluptua. At vero eos et accusam et justo duo dolores
            et ea rebum. 
          </p>
          <div className="flex flex-row flex-wrap items-center justify-between gap-4 mb-5">
            <div className="flex items-center gap-3 w-72">
              <RiSpeedUpFill size={30} />
              <span className="text-lg font-medium">
                Высокая скорость интернета
              </span>
            </div>
            <div className="flex items-center gap-3 w-72">
              <RiShieldKeyholeLine size={30} />
              <span className="text-lg font-medium">
                Надежная защита данных
              </span>
            </div>
            <div className="flex items-center gap-3 w-72">
              <MdOutlineHeadsetMic size={30} />
              <span className="text-lg font-medium">
                Круглосуточная поддержка
              </span>
            </div>
            <div className="flex items-center gap-3 w-72">
              <RiMoneyDollarBoxLine size={30} />
              <span className="text-lg font-medium">Доступные цены</span>
            </div>
          </div>
          <Button
            color="primary"
            variant="shadow"
            className="text-white w-72"
            size="lg"
          >
            Подключить
          </Button>
        </div>
      </div>
      <Advantages />
      <div className="py-10 flex items-center flex-col">
        <h2 className="text-4xl font-bold mb-5">Тарифы</h2>
        <div className="flex gap-5 mb-5">
          <Button color="primary" className="text-white">
            Для дома
          </Button>
          <Button color="primary" variant="bordered">
            Для квартиры{" "}
          </Button>
        </div>
        <div className="flex gap-10 flex-row">
          <Tariff
            name={"Тариф 1"}
            price={100}
            speed={30}
            isIcon={<GiWindSlap color="purple" size={200} />}
          />
          <Tariff name={"Тариф 2"} price={200} speed={50} />
          <Tariff name={"Тариф 3"} price={300} speed={70} />
          <Tariff
            name={"Тариф 4"}
            price={400}
            speed={100}
            isIcon={<GiWhirlwind color="purple" size={200} />}
          />
        </div>
      </div>
      <div className="py-10 flex items-center flex-col">
        <h2 className="text-4xl font-bold mb-5">Новости</h2>
        <Accordion selectionMode="multiple" variant="splitted">
          <AccordionItem
            key="1"
            aria-label="Accordion 1"
            title="Новость про интернет"
            subtitle="Про интернет"
          >
            текст текст текст текст тексттекст текст текст текст текст текст
            текст
          </AccordionItem>
          <AccordionItem
            key="2"
            aria-label="Accordion 2"
            title="Новость про домофон"
            subtitle="Про домофон"
          >
            текст текст текст текст тексттекст текст текст текст текст текст
            текст
          </AccordionItem>
          <AccordionItem
            key="3"
            aria-label="Accordion 3"
            title="Новость про телевидение"
            subtitle="Про телевидение"
          >
            текст текст текст текст тексттекст текст текст текст текст текст
            текст
          </AccordionItem>
        </Accordion>
        <Link className="mt-5" isExternal showAnchorIcon href="#">
          Перейти ко всем новостям
        </Link>
      </div>
    </div>
  );
};

export default Home;
