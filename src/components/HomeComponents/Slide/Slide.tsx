import React from "react";

import { BsSpeedometer2 } from "react-icons/bs";
import { FaShieldAlt } from "react-icons/fa";
import { TbHeadset } from "react-icons/tb";
import { RiMoneyDollarBoxFill } from "react-icons/ri";

import { Button, Image } from "@heroui/react";
import { useNavigate } from "react-router";

interface SlideProps {
  title: string;
  description: string;
  imageUrl: string;
  url: string;
}

const Slide: React.FC<SlideProps> = ({ title, description, imageUrl, url }) => {

  const navigate = useNavigate();

  return (
    <div className="py-20 pb-32 flex justify-around items-center">
      <div className="w-1/2">
        <h2 className="text-4xl font-bold mb-5">{title}</h2>
        <p className="mb-5">{description}</p>
        <div className="flex flex-row flex-wrap items-center gap-4 mb-5">
          <div className="flex items-center gap-3 w-72">
            <BsSpeedometer2 size={30} />
            <span className="text-lg font-medium">Высокая скорость интернета</span>
          </div>
          <div className="flex items-center gap-3 w-72">
            <FaShieldAlt size={30} />
            <span className="text-lg font-medium">Надежная защита данных</span>
          </div>
          <div className="flex items-center gap-3 w-72">
            <TbHeadset size={30} />
            <span className="text-lg font-medium">Круглосуточная поддержка</span>
          </div>
          <div className="flex items-center gap-3 w-72">
            <RiMoneyDollarBoxFill size={30} />
            <span className="text-lg font-medium">Доступные цены</span>
          </div>
        </div>
        <Button
          aria-label="Подключить"
          variant="shadow"
          color="primary"
          className="text-white w-72"
          size="lg"
          onPress={() => navigate(url)}
        >
          Подключить
        </Button>
      </div>
      <div className="w-2/5 ">
        <Image isBlurred src={imageUrl} />
      </div>
    </div>
  );
};

export default Slide;