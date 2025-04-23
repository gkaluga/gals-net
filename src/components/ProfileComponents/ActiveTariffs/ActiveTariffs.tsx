import { Card, Tabs, Tab, Chip, Button } from "@heroui/react";
import { FiPackage } from "react-icons/fi";
import { useNavigate } from "react-router";

export default function ActiveTariffs() {

  const navigate = useNavigate();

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
          <div className="grid grid-cols-1 md:grid-cols-1 gap-6 mt-4">
            <Card className="p-4 flex sm:flex-row flex-col justify-between">
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">Базовый</h3>
                <p className="text-sm text-default-600 dark:text-default-500">Стоимость: 150 ₽/мес</p>
                <p className="text-sm text-default-600 dark:text-default-500">Скорость: 100 Мбит/с</p>
                <Chip variant="flat" className="mt-1 w-fit" color="success">Активен</Chip>
              </div>
              <div className="flex flex-col-reverse">
                <Button size="md" variant='shadow' color='primary' className="mt-2" onPress={() => navigate("/internet")}>
                  Сменить тариф
                </Button>
              </div>
            </Card>
          </div>
        </Tab>

        <Tab title="Телевидение">
          <div className="mt-4">
            <Card className="p-4 flex sm:flex-row flex-col justify-between">
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">Цифровое ТВ+</h3>
                <p className="text-sm text-default-600 dark:text-default-500">Стоимость: 150 ₽/мес</p>
                <p className="text-sm text-default-600 dark:text-default-500">200 каналов, архив, запись передач</p>
                <Chip variant="flat" className="mt-1 w-fit" color="success">Активен</Chip>
              </div>
              <div className="flex flex-col-reverse">
                <Button size="md" variant='shadow' color='primary' className="mt-2" onPress={() => navigate("/tv")}>
                  Сменить тариф
                </Button>
              </div>
            </Card>
          </div>
        </Tab>

        <Tab title="Домофон">
          <div className="mt-4">
            <Card className="p-4 flex sm:flex-row flex-col justify-between">
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">Умный домофон</h3>
                <p className="text-sm text-default-600 dark:text-default-500">Стоимость: 150 ₽/мес</p>
                <p className="text-sm text-default-600 dark:text-default-500">архив, доступ через телефон</p>
                <Chip variant="flat" className="mt-1 w-fit" color="success">Активен</Chip>
              </div>
              <div className="flex flex-col-reverse">
                <Button size="md" variant='shadow' color='primary' className="mt-2" onPress={() => navigate("/intercom")}>
                  Сменить тариф
                </Button>
              </div>
            </Card>
          </div>
        </Tab>

        <Tab title="Камеры">
          <div className="mt-4">
            <Card className="p-4  flex sm:flex-row flex-col justify-between">
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">Камеры</h3>
                <p className="text-sm text-default-600 dark:text-default-500">Стоимость: 150 ₽/мес</p>
                <p className="text-sm text-default-600 dark:text-default-500">архив, доступ через телефон</p>
                <Chip variant="flat" className="mt-1 w-fit" color="success">Активен</Chip>
              </div>
              <div className="flex flex-col-reverse">
                <Button size="md" variant='shadow' color='primary' className="mt-2" onPress={() => navigate("/cameras")}>
                  Сменить тариф
                </Button>
              </div>
            </Card>
          </div>
        </Tab>
      </Tabs>
    </Card>
  );
}
