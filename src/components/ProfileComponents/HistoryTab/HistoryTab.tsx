import { Card, Chip } from "@heroui/react";
import { FiClock } from "react-icons/fi";

type ChipColor = "success" | "warning" | "danger" | "primary" | "default" | "secondary";

interface HistoryItem {
  date: string;
  action: string;
  type: ChipColor;
  label?: string;
  sublabel?: string;
}

const historyData: HistoryItem[] = [
  {
    date: "12.04.2025",
    action: "Пополнение счёта",
    type: "success",
    label: "+500 ₽",
  },
  {
    date: "10.04.2025",
    action: "Подключение тарифа",
    type: "warning",
    label: "Премиум Интернет",
  },
  {
    date: "01.04.2025",
    action: "Списание по тарифу",
    type: "danger",
    label: "-150 ₽",
    sublabel: "Базовый Интернет",
  },
  {
    date: "25.03.2025",
    action: "Изменение настроек аккаунта",
    type: "primary",
  },
];

export default function HistoryTab() {
  return (
    <Card className="mt-6 p-6">
      <div className="flex items-center gap-4 mb-6">
        <FiClock className="text-2xl text-primary" />
        <div>
          <h2 className="text-xl font-semibold">История операций</h2>
          <p className="text-sm text-default-600 dark:text-default-500">
            Последние транзакции и действия
          </p>
        </div>
      </div>

      <div className="space-y-6 border-l border-default-300 dark:border-default-400 pl-4">
        {historyData.map((item, idx) => (
          <div className="relative pl-4" key={idx}>
            <div
              className={`absolute -left-2 top-1 w-3 h-3 rounded-full ${
                item.type === "success"
                  ? "bg-success"
                  : item.type === "warning"
                  ? "bg-warning"
                  : item.type === "danger"
                  ? "bg-danger"
                  : item.type === "primary"
                  ? "bg-primary"
                  : "bg-default"
              }`}
            />
            <div className="text-sm text-default-600 dark:text-default-500">
              <span className="font-medium">{item.date}</span> — {item.action}{" "}
              {item.sublabel && (
                <Chip variant="flat" size="sm">
                  {item.sublabel}
                </Chip>
              )}{" "}
              {item.label && (
                <Chip variant="flat" color={item.type} size="sm">
                  {item.label}
                </Chip>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
