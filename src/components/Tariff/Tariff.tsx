import { Button, Card, CardBody, CardFooter, CardHeader } from "@heroui/react";
import React from "react";

type TariffType = {
  name: string;
  price: number;
  speed: number;
  isIcon?: any;
};

const Tariff: React.FC<TariffType> = ({ name, price, speed, isIcon }) => {
  return (
    <>
      <Card className="p-5 w-80 bg-background/60 dark:bg-default-100/50 max-w-[610px] relative overflow-hidden" >
        {isIcon && (
          <div className="absolute opacity-20 dark:opacity-70 top-40 left-20 transform translate-x-1/4 -translate-y-1/4 -rotate-12">
            {isIcon}
          </div>
        )}
        <CardHeader>
          <h3 className="font-bold text-3xl text-primary">{name}</h3>
        </CardHeader>
        <CardBody>
          <div className="my-2">
            <h4 className="text-grey text-2xl font-bold">Скорость:</h4>
            <p className="text-grey text-4xl font-bold">
              {speed} <span className="text-base font-normal">Мбит/с</span>
            </p>
          </div>
          <div className="my-2">
            <h4 className="text-grey text-2xl font-bold">Цена:</h4>
            <p className="text-grey text-4xl font-bold">
              {price} <span className="text-base font-normal">₽/мес.</span>
            </p>
          </div>
        </CardBody>
        <CardFooter>
          <Button fullWidth className="bg-primary text-white">
            Подключить
          </Button>
        </CardFooter>
      </Card>
    </>
  );
};

export default Tariff;
