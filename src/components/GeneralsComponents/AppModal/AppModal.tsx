import { Modal, ModalBody, ModalContent, ModalFooter, ModalHeader } from "@heroui/react";
import { Button, Input } from "@heroui/react";

interface ModalComponentProps {
  isOpen: boolean;
  onClose: () => void;
  modalPosition: { x: number; y: number };
}

const AppModal: React.FC<ModalComponentProps> = ({ isOpen, onClose, modalPosition}) => {


  return (
    <>
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        placement="center"
        backdrop="blur"
        size="xl"
        motionProps={{
          initial: {
            scale: 0,
            opacity: 0,
            x: modalPosition.x - window.innerWidth / 2,
            y: modalPosition.y - window.innerHeight / 2,
          },
          animate: {
            scale: 1,
            opacity: 1,
            x: 0,
            y: 0,
          },
          exit: {
            scale: 0,
            opacity: 0,
            x: modalPosition.x - window.innerWidth / 2,
            y: modalPosition.y - window.innerHeight / 2,
          },
          transition: { duration: 0.3, ease: "anticipate" },
        }}
      >
        <ModalContent>
            <>
              <ModalHeader className="flex flex-col gap-1">
                Оставить заявку
              </ModalHeader>
              <ModalBody>
                <Input
                  label="Номер телефона"
                  size="lg"
                  type="tel"
                  variant="underlined"
                  placeholder="Введите свой номер телефона"
                />
                <Input
                  label="ФИО"
                  size="lg"
                  variant="underlined"
                  placeholder="Введите свое ФИО"
                />
                <Input
                  label="Адрес"
                  size="lg"
                  variant="underlined"
                  placeholder="Введите свой адрес"
                />
              </ModalBody>
              <ModalFooter>
                <Button
                  color="primary"
                  className="text-white"
                  onPress={onClose}
                  variant="shadow"
                  aria-label="Закрыть модальное окно"
                >
                  Отправить
                </Button>
              </ModalFooter>
            </>
        </ModalContent>
      </Modal>
    </>
  );
};

export default AppModal;
