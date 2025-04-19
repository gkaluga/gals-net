import { Card, Button, Image } from "@heroui/react";

export default function ProfileInfoCard() {
  return (
    <Card className="rounded-2xl shadow-md col-span-2">
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold">Профиль</h2>
            <p className="text-muted-foreground text-sm">
              Информация о пользователе
            </p>
          </div>
          <Button size="sm">
            Редактировать
          </Button>
        </div>

        <div className="flex items-center space-x-4">
          <Image
            src="https://heroui.com/images/hero-card-complete.jpeg"
            alt="Avatar"
            className="w-16 h-16 rounded-full object-cover"
          />
          <div>
            <p className="text-lg font-medium">Александра Александрова</p>
            <p className="text-muted-foreground text-sm">alex@gmail.com</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
