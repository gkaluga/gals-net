import { Card, Button, Chip } from "@heroui/react";
import { FiSettings } from "react-icons/fi";

interface Props {
  notificationsEnabled: boolean;
  twoFAEnabled: boolean;
  onEdit: () => void;
  autoPay: boolean;
}

export default function AccountSettingsCard({
  notificationsEnabled,
  twoFAEnabled,
  onEdit,
  autoPay
}: Props) {
  return (
    <Card className="p-6 flex justify-between">
      <div className="flex items-center gap-4 mb-4">
        <FiSettings className="text-2xl text-primary" />
        <div>
          <h2 className="text-xl font-semibold">Настройки аккаунта</h2>
          <p className="text-sm text-default-600 dark:text-default-500">
            Измените параметры безопасности и уведомлений
          </p>
        </div>
      </div>
      <div className="space-y-2 text-md text-default-600 dark:text-default-500">
        <div>
          Уведомления:{" "}
          <Chip variant="flat" color={notificationsEnabled ? "success" : "default"}>
            {notificationsEnabled ? "Включены" : "Отключены"}
          </Chip>
        </div>
        <div>
          Двухфакторная аутентификация:{" "}
          <Chip variant="flat" color={twoFAEnabled ? "success" : "default"}>
            {twoFAEnabled ? "Включена" : "Отключена"}
          </Chip>
        </div>
        <div>
          Автоматическая оплата тарифов:{" "}
          <Chip variant="flat" color={autoPay ? "success" : "default"}>
            {autoPay ? "Включена" : "Отключена"}
          </Chip>
        </div>
      </div>
      <Button color="primary" onPress={onEdit} variant="shadow" className="mt-4">
        Изменить настройки
      </Button>
    </Card>
  );
}
