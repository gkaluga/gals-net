import React, { useState } from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  Link,
  DropdownTrigger,
  Dropdown,
  DropdownMenu,
  Avatar,
  DropdownItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Divider,
  Switch,
  Image,
} from "@heroui/react";
import { FaVk } from "react-icons/fa";
import { RiTelegram2Fill } from "react-icons/ri";
import { useTheme } from "next-themes";
import { MdOutlineWbSunny } from "react-icons/md";
import { FaRegMoon } from "react-icons/fa";

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();

  // Массивы для данных
  const menuItems = [
    { label: "Интернет", href: "#" },
    { label: "Телевидение", href: "#" },
    { label: "Домофон", href: "#" },
    { label: "Камеры", href: "#" },
    { label: "Акции", href: "#" },
    { label: "Новости", href: "#" },
    { label: "О компания", href: "#" },
  ];

  const footerSections = [
    {
      title: "Услуги",
      items: ["Интернет", "Телевидение", "Домофоны", "Камеры"],
    },
    {
      title: "Компания",
      items: ["Акции", "Новости", "О компании"],
    },
    {
      title: "Контакты",
      items: ["Телефон", "Почта"],
    },
  ];

  return (
    <div>
      {/* Верхнее меню */}
      <Navbar height={30} isBordered className="hidden sm:flex">
      <NavbarContent justify="start"></NavbarContent>
        <NavbarContent justify="center">
          <NavbarItem>
            <Link className="cursor-pointer text-sm">Для клиентов</Link>
          </NavbarItem>
          <NavbarItem>
            <Link className="cursor-pointer text-sm" color="foreground">
              Для бизнеса
            </Link>
          </NavbarItem>
        </NavbarContent>
        <NavbarContent justify="end"></NavbarContent>
      </Navbar>

      {/* Основное меню */}
      <Navbar height={75} isBordered isMenuOpen={isMenuOpen}>
        <NavbarContent>
          <NavbarMenuToggle
            onPress={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="sm:hidden ml-5"
          />
          <NavbarBrand>
            <p className="font-bold text-4xl text-inherit">ГАЛС</p>
          </NavbarBrand>
        </NavbarContent>

        {/* Десктопное меню */}
        <NavbarContent className="hidden sm:flex gap-4" justify="center">
          {menuItems.map((item, index) => (
            <NavbarItem key={index}>
              <Link className="cursor-pointer" color="foreground" href={item.href}>
                {item.label}
              </Link>
            </NavbarItem>
          ))}
        </NavbarContent>

        {/* Правая часть меню */}
        <NavbarContent as="div" justify="end">
          <Dropdown placement="bottom-start">
            <DropdownTrigger>
              <Avatar as="button" className="transition-transform" />
            </DropdownTrigger>
            <DropdownMenu aria-label="Profile Actions" variant="flat">
              <DropdownItem key="logout">Log Out</DropdownItem>
            </DropdownMenu>
          </Dropdown>
          <Switch
            isSelected={theme === "dark"}
            color="default"
            endContent={<MdOutlineWbSunny />}
            size="lg"
            startContent={<FaRegMoon />}
            onChange={() => setTheme(theme === "dark" ? "light" : "dark")}
          />
        </NavbarContent>

        {/* Мобильное меню */}
        <NavbarMenu>
          {menuItems.map((item, index) => (
            <NavbarMenuItem key={index}>
              <Link className="cursor-pointer" color="foreground" href={item.href}>
                {item.label}
              </Link>
            </NavbarMenuItem>
          ))}
          <NavbarMenuItem className="mt-5">
            <Link className="cursor-pointer">Для клиентов</Link>
          </NavbarMenuItem>
          <NavbarMenuItem>
            <Link className="cursor-pointer" color="foreground">
              Для бизнеса
            </Link>
          </NavbarMenuItem>
        </NavbarMenu>
      </Navbar>

      {/* Основной контент */}
      {children}

      {/* Футер */}
      <Divider orientation="horizontal" className="mb-5" />
      <div style={{ maxWidth: "1400px", margin: "0 auto", overflow: "hidden" }}>
        <div className="flex flex-col sm:flex-row pb-5">
          <div className="hidden sm:block sm:w-1/5">
            <Image isBlurred src="./LogoGals.png" />
          </div>

          {footerSections.map((section, index) => (
            <div key={index} className="w-full sm:w-1/5 p-4 sm:px-0">
              <div className="space-y-1">
                <h4 className="text-medium mb-4 font-bold">{section.title}</h4>
              </div>
              <div className="flex flex-col space-y-4 text-small">
                {section.items.map((item, idx) => (
                  <div key={idx}>{item}</div>
                ))}
              </div>
            </div>
          ))}

          <div className="w-full sm:w-1/5 p-4 sm:px-0">
            <div className="space-y-1">
              <h4 className="text-medium mb-4 font-bold">Социальные сети</h4>
            </div>
            <div className="flex flex-row gap-5 text-small">
              <div>
                <FaVk size={30} />
              </div>
              <div>
                <RiTelegram2Fill size={30} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Нижний блок футера */}
      <Divider orientation="horizontal" className="mb-2" />
      <div
        className="flex justify-between px-4 sm:px-0"
        style={{ maxWidth: "1400px", margin: "0 auto", paddingBottom: 10 }}
      >
        <div>© Galsnet 2025</div>
        <div>Политика конфиденциальности</div>
      </div>
    </div>
  );
};

export default AppLayout;