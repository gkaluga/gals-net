import React, { useEffect, useState } from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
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
import { useLocation, Link as RouterLink } from "react-router"; // Импортируем useLocation
import SupportChat from "../SupportChat/SupportChat";

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [activeLink, setActiveLink] = useState<string>("");

  const location = useLocation();

  useEffect(() => {
    setActiveLink(location.pathname); // Устанавливаем активную ссылку при изменении пути
    setIsMenuOpen(false);
  }, [location]);

  // Массивы для данных
  const menuItems = [
    { label: "Интернет", href: "/internet" },
    { label: "Телевидение", href: "/tv" },
    { label: "Домофон", href: "/intercom" },
    { label: "Камеры", href: "/cameras" },
    { label: "Акции", href: "/promos" },
    { label: "Новости", href: "/news" },
    { label: "О компании", href: "/about" },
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
            <RouterLink to="/" className="cursor-pointer text-primary text-sm">
              Для клиентов
            </RouterLink>
          </NavbarItem>
          <NavbarItem>
            <RouterLink to="/" className="cursor-pointer text-sm">
              Для бизнеса
            </RouterLink>
          </NavbarItem>
        </NavbarContent>
        <NavbarContent justify="end"></NavbarContent>
      </Navbar>

      {/* Основное меню */}
      <Navbar height={75} isBordered isMenuOpen={isMenuOpen}>
        <NavbarContent>
          <NavbarMenuToggle
            onChange={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="sm:hidden ml-5"
          />
          <NavbarBrand>
            <RouterLink to={"/"} className="cursor-pointer">
              <p className="font-bold text-4xl text-inherit">ГАЛС</p>
            </RouterLink>
          </NavbarBrand>
        </NavbarContent>

        {/* Десктопное меню */}
        <NavbarContent className="hidden sm:flex gap-4" justify="center">
          {menuItems.map((item, index) => (
            <NavbarItem key={index}>
              <RouterLink
                to={item.href}
                className={`cursor-pointer ${
                  activeLink === item.href ? "text-primary" : "text-foreground"
                }`}
              >
                {item.label}
              </RouterLink>
            </NavbarItem>
          ))}
        </NavbarContent>

        {/* Правая часть меню */}
        <NavbarContent as="div" justify="end">
          <Dropdown>
            <DropdownTrigger>
              <Avatar as="button" aria-label="Профиль" className="transition-transform" />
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
              <RouterLink
                to={item.href}
                className="cursor-pointer"
                style={{
                  color:
                    activeLink === item.href
                      ? "#a540ff"
                      : "var(--foreground-color)",
                }}
              >
                {item.label}
              </RouterLink>
            </NavbarMenuItem>
          ))}
          <NavbarMenuItem className="mt-5">
            <RouterLink to="/clients" className="cursor-pointer">
              Для клиентов
            </RouterLink>
          </NavbarMenuItem>
          <NavbarMenuItem>
            <RouterLink to="/business" className="cursor-pointer">
              Для бизнеса
            </RouterLink>
          </NavbarMenuItem>
        </NavbarMenu>
      </Navbar>

      {/* Основной контент */}
      {children}

      {/* Футер */}
      <Divider orientation="horizontal" className="mb-5 mt-5" />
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
      <SupportChat />
    </div>
  );
};

export default AppLayout;
