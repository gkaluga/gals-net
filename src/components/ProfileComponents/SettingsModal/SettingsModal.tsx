import { Button, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Switch } from "@heroui/react";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  notificationsEnabled: boolean;
  setNotificationsEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  twoFAEnabled: boolean;
  setTwoFAEnabled: React.Dispatch<React.SetStateAction<boolean>>;
}

const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  notificationsEnabled,
  setNotificationsEnabled,
  twoFAEnabled,
  setTwoFAEnabled,
}) => {

  const handleSave = () => {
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
              isSelected={notificationsEnabled}
              onChange={() => setNotificationsEnabled(!notificationsEnabled)}
            />
          </div>

          {/* Переключатель для двухфакторной аутентификации */}
          <div className="flex items-center gap-2">
            <span>Двухфакторная аутентификация</span>
            <Switch
              isSelected={twoFAEnabled}
              onChange={() => setTwoFAEnabled(!twoFAEnabled)}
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
