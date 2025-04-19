import { Card, Tabs, Tab, Chip } from "@heroui/react";
import { FiPackage } from "react-icons/fi";

export default function ActiveTariffs() {
  return (
    <Card className="col-span-2 lg:col-span-2 p-6">
      <div className="flex items-center gap-4 mb-4">
        <FiPackage className="text-2xl text-primary" />
        <div>
          <h2 className="text-xl font-semibold">Активные тарифы</h2>
          <p className="text-sm text-default-600 dark:text-default-500">
            Управление и описание текущих тарифов
          </p>
        </div>
      </div>

      <Tabs variant="bordered" radius="lg" className="mt-4">
        <Tab title="Интернет">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <Card className="p-4">
              <h3 className="font-semibold text-lg mb-2">Базовый</h3>
              <p className="text-sm text-default-600 dark:text-default-500">
                Стоимость: 150 ₽/мес
              </p>
              <p className="text-sm text-default-600 dark:text-default-500">
                Скорость: 100 Мбит/с
              </p>
              <Chip variant="flat" className="mt-2 w-fit" color="success">
                Активен
              </Chip>
            </Card>
            <Card className="p-4">
              <h3 className="font-semibold text-lg mb-2">Премиум</h3>
              <p className="text-sm text-default-600 dark:text-default-500">
                Стоимость: 300 ₽/мес
              </p>
              <p className="text-sm text-default-600 dark:text-default-500">
                Скорость: 500 Мбит/с
              </p>
              <Chip variant="flat" className="mt-2 w-fit" color="warning">
                Ожидает подключения
              </Chip>
            </Card>
          </div>
        </Tab>

        <Tab title="Телевидение">
          <div className="mt-4 text-sm text-default-600 dark:text-default-500">
            <Card className="p-4">
              <h3 className="font-semibold text-lg mb-2">Цифровое ТВ+</h3>
              <p className="text-default-600 dark:text-default-500">Стоимость: 150 ₽/мес</p>
              <p className="text-default-600 dark:text-default-500">200 каналов, архив, запись передач</p>
              <Chip variant="flat" className="mt-2 w-fit" color="success">
                Активен
              </Chip>
            </Card>
          </div>
        </Tab>

        <Tab title="Домофон">
          <div className="mt-4 text-sm text-default-600 dark:text-default-500">
            <Card className="p-4">
              <h3 className="font-semibold text-lg mb-2">Умный домофон</h3>
              <p className="text-default-600 dark:text-default-500">Стоимость: 150 ₽/мес</p>
              <p className="text-default-600 dark:text-default-500">архив, доступ через телефон</p>
              <Chip variant="flat" className="mt-2 w-fit" color="success">
                Активен
              </Chip>
            </Card>
          </div>
        </Tab>

        <Tab title="Камеры">
          <div className="mt-4 text-sm text-default-600 dark:text-default-500">
            <Card className="p-4">
              <h3 className="font-semibold text-lg mb-2">Камеры</h3>
              <p className="text-default-600 dark:text-default-500">Стоимость: 150 ₽/мес</p>
              <p className="text-default-600 dark:text-default-500">архив, доступ через телефон</p>
              <Chip variant="flat" className="mt-2 w-fit" color="success">
                Активен
              </Chip>
            </Card>
          </div>
        </Tab>
      </Tabs>
    </Card>
  );
}
