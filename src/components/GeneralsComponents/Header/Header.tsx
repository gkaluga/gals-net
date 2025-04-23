import { useEffect, useState } from "react";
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
  Switch,
} from "@heroui/react";
import { MdOutlineWbSunny } from "react-icons/md";
import { FaRegMoon } from "react-icons/fa";
import { useTheme } from "next-themes";
import { Link as RouterLink, useLocation, useNavigate } from "react-router";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [activeLink, setActiveLink] = useState<string>("");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    setActiveLink(location.pathname); // Устанавливаем активную ссылку при изменении пути
    setIsMenuOpen(false);
  }, [location]);

  const menuItems = [
    { label: "Интернет", href: "/internet" },
    { label: "Телевидение", href: "/tv" },
    { label: "Домофон", href: "/intercom" },
    { label: "Камеры", href: "/cameras" },
    { label: "Акции", href: "/promos" },
    { label: "Новости", href: "/news" },
    { label: "О компании", href: "/about" },
  ];

  return (
    <>
      {/* Верхнее меню */}
      <Navbar height={30} isBordered className="hidden md:flex">
        <NavbarContent justify="start" />
        <NavbarContent justify="center">
          <NavbarItem>
            <RouterLink
              to="/"
              className={`cursor-pointer ${
                activeLink !== "/business" ? "text-primary" : "text-foreground"
              } text-sm`}
            >
              Для клиентов
            </RouterLink>
          </NavbarItem>
          <NavbarItem>
            <RouterLink
              to="/business"
              className={`cursor-pointer ${
                activeLink === "/business" ? "text-primary" : "text-foreground"
              } text-sm`}
            >
              Для бизнеса
            </RouterLink>
          </NavbarItem>
        </NavbarContent>
        <NavbarContent justify="end" />
      </Navbar>

      {/* Основное меню */}
      <Navbar height={75} isBordered isMenuOpen={isMenuOpen}>
        <NavbarContent>
          <NavbarMenuToggle
            onChange={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="md:hidden ml-5"
          />
          <NavbarBrand>
            <RouterLink to={"/"} className="cursor-pointer">
              <p className="font-bold text-4xl text-inherit">ГАЛС</p>
            </RouterLink>
          </NavbarBrand>
        </NavbarContent>

        {/* Десктопное меню */}
        <NavbarContent className="hidden md:flex gap-4" justify="center">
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
              <Avatar
                as="button"
                aria-label="Профиль"
                className="transition-transform"
              />
            </DropdownTrigger>
            <DropdownMenu aria-label="Profile Actions" variant="flat">
              <DropdownItem onPress={() => navigate("/login")} key="login">Личный кабинет</DropdownItem>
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
            <RouterLink to="/" className={`cursor-pointer ${activeLink !== "/business" ? "text-primary" : "text-foreground"}`}>
              Для клиентов
            </RouterLink>
          </NavbarMenuItem>
          <NavbarMenuItem>
            <RouterLink to="/business" className={`cursor-pointer ${activeLink === "/business" ? "text-primary" : "text-foreground"}`}>
              Для бизнеса
            </RouterLink>
          </NavbarMenuItem>
        </NavbarMenu>
      </Navbar>
    </>
  );
};

export default Header;
