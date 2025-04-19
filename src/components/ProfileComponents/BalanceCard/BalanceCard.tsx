import { Card, Button, Chip } from "@heroui/react";
import { FiCreditCard } from "react-icons/fi";

export default function BalanceCard() {
  return (
    <Card className="col-span-1 p-6 flex flex-col justify-between">
      <div className="flex items-center gap-4 mb-4">
        <FiCreditCard className="text-2xl text-primary" />
        <div>
          <h2 className="text-xl font-semibold">Баланс</h2>
          <p className="text-sm text-default-600 dark:text-default-500">
            Актуальный остаток средств
          </p>
        </div>
      </div>

      <div className="text-3xl font-bold text-success-500 mb-2">350 ₽</div>
      <Chip color="success" variant="flat" className="w-fit mb-6">
        Оплачен до 30.04.2025
      </Chip>

      <Button variant="shadow" color="primary" className="mt-auto w-full">
        Пополнить
      </Button>
    </Card>
  );
}
