import { Card, Image } from "@heroui/react";
import { useRef, useState } from "react";
import { FiEdit2 } from "react-icons/fi";

export default function ProfileInfoCard() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [avatar, setAvatar] = useState<string>(
    "https://heroui.com/images/hero-card-complete.jpeg"
  );

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          setAvatar(reader.result.toString());
        }
      };
      reader.readAsDataURL(file);
    }
  };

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
        </div>

        <div className="flex items-center space-x-4">
          <div
            className="relative group w-16 h-16"
            onClick={handleAvatarClick}
          >
            <Image
              src={avatar}
              alt="Avatar"
              className="w-16 h-16 rounded-medium object-cover cursor-pointer"
            />
            <div className="absolute inset-0 z-10 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-medium flex items-center justify-center cursor-pointer">
              <FiEdit2 size={20} className="text-white text-sm" />
            </div>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
          </div>

          <div>
            <p className="text-lg font-medium">Александра Александрова</p>
            <p className="text-muted-foreground text-sm">alex@gmail.com</p>
          </div>
        </div>
      </div>
    </Card>
  );
}
