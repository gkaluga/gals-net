import {
  Button,
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Switch,
} from "@heroui/react";
import { useEffect, useState } from "react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  notificationsEnabled: boolean;
  setNotificationsEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  twoFAEnabled: boolean;
  setTwoFAEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  autoPay: boolean;
  setAutoPay: React.Dispatch<React.SetStateAction<boolean>>;
}

const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  notificationsEnabled,
  setNotificationsEnabled,
  twoFAEnabled,
  setTwoFAEnabled,
  autoPay,
  setAutoPay,
}) => {
  const [localNotificationsEnabled, setLocalNotificationsEnabled] = useState(notificationsEnabled);
  const [localTwoFAEnabled, setLocalTwoFAEnabled] = useState(twoFAEnabled);
  const [localAutoPay, setLocalAutoPay] = useState(autoPay);

  // Синхронизировать локальные значения с внешними при открытии
  useEffect(() => {
    if (isOpen) {
      setLocalNotificationsEnabled(notificationsEnabled);
      setLocalTwoFAEnabled(twoFAEnabled);
      setLocalAutoPay(autoPay);
    }
  }, [isOpen, notificationsEnabled, twoFAEnabled, autoPay]);

  const handleSave = () => {
    setNotificationsEnabled(localNotificationsEnabled);
    setTwoFAEnabled(localTwoFAEnabled);
    setAutoPay(localAutoPay);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalContent>
        <ModalHeader>Настройки аккаунта</ModalHeader>
        <ModalBody className="space-y-4">
          <div className="flex items-center gap-2">
            <span>Уведомления</span>
            <Switch
              isSelected={localNotificationsEnabled}
              onChange={() => setLocalNotificationsEnabled((prev) => !prev)}
            />
          </div>

          <div className="flex items-center gap-2">
            <span>Двухфакторная аутентификация</span>
            <Switch
              isSelected={localTwoFAEnabled}
              onChange={() => setLocalTwoFAEnabled((prev) => !prev)}
            />
          </div>

          <div className="flex items-center gap-2">
            <span>Автоматическая оплата тарифов</span>
            <Switch
              isSelected={localAutoPay}
              onChange={() => setLocalAutoPay((prev) => !prev)}
            />
          </div>
        </ModalBody>
        <ModalFooter>
          <Button variant="light" onPress={onClose}>
            Отмена
          </Button>
          <Button color="primary" onPress={handleSave}>
            Сохранить
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};

export default SettingsModal;
