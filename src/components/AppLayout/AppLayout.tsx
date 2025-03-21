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

  return (
    <div>
      <Navbar height={30} isBordered>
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
      <Navbar
        height={75}
        isBordered
        isMenuOpen={isMenuOpen}
        onMenuOpenChange={setIsMenuOpen}
      >
        <NavbarContent>
          <NavbarMenuToggle
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="sm:hidden"
          />
          <NavbarBrand>
            <p className="font-bold text-4xl text-inherit">ГАЛС</p>
          </NavbarBrand>
        </NavbarContent>

        <NavbarContent className="hidden sm:flex gap-4" justify="center">
          <NavbarItem>
            <Link className="cursor-pointer" color="foreground" href="#">
              Интернет
            </Link>
          </NavbarItem>
          <NavbarItem>
            <Link className="cursor-pointer" aria-current="page" href="#">
              Телевидение
            </Link>
          </NavbarItem>
          <NavbarItem>
            <Link className="cursor-pointer" color="foreground" href="#">
              Домофон
            </Link>
          </NavbarItem>
          <NavbarItem>
            <Link className="cursor-pointer" color="foreground" href="#">
              Камеры
            </Link>
          </NavbarItem>
          <NavbarItem>
            <Link className="cursor-pointer" color="foreground" href="#">
              Акции
            </Link>
          </NavbarItem>
          <NavbarItem>
            <Link className="cursor-pointer" color="foreground" href="#">
              Новости
            </Link>
          </NavbarItem>
          <NavbarItem>
            <Link className="cursor-pointer" color="foreground" href="#">
              О компании
            </Link>
          </NavbarItem>
        </NavbarContent>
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
          >
          </Switch>
        </NavbarContent>
        
        <NavbarMenu className="gals-net">
          <NavbarMenuItem>
            <Link className="cursor-pointer" color="foreground" href="#">
              Интернет
            </Link>
          </NavbarMenuItem>
          <NavbarMenuItem>
            <Link className="cursor-pointer" href="#">
              Телевидение
            </Link>
          </NavbarMenuItem>
          <NavbarMenuItem>
            <Link className="cursor-pointer" color="foreground" href="#">
              Домофон
            </Link>
          </NavbarMenuItem>
          <NavbarMenuItem>
            <Link className="cursor-pointer" color="foreground" href="#">
              Камеры
            </Link>
          </NavbarMenuItem>
          <NavbarMenuItem>
            <Link className="cursor-pointer" color="foreground" href="#">
              Акции
            </Link>
          </NavbarMenuItem>
          <NavbarMenuItem>
            <Link className="cursor-pointer" color="foreground" href="#">
              Новости
            </Link>
          </NavbarMenuItem>
          <NavbarMenuItem>
            <Link className="cursor-pointer" color="foreground" href="#">
              О компании
            </Link>
          </NavbarMenuItem>
        </NavbarMenu>
      </Navbar>
      {children}
      <Divider orientation="horizontal" className="mb-5" />
      <div style={{ maxWidth: "1400px", margin: "0px auto" }}>
        <div className="flex flex-row pb-5">
          <div className="w-1/5">
            <img src="" alt="" />
          </div>

          <div className="w-1/5">
            <div className="space-y-1">
              <h4 className="text-medium mb-4 font-bold">Услуги</h4>
            </div>
            <div className="flex flex-col space-y-4 text-small">
              <div>Интернет</div>
              <div>Телевидение</div>
              <div>Домофоны</div>
              <div>Камеры</div>
            </div>
          </div>

          <div className="w-1/5">
            <div className="space-y-1">
              <h4 className="text-medium mb-4 font-bold">Компания</h4>
            </div>
            <div className="flex flex-col space-y-4 text-small">
              <div>Акции</div>
              <div>Новости</div>
              <div>О компании</div>
            </div>
          </div>

          <div className="w-1/5">
            <div className="space-y-1">
              <h4 className="text-medium mb-4 font-bold">Контакты</h4>
            </div>
            <div className="flex flex-col space-y-4 text-small">
              <div>Телефон</div>
              <div>Почта</div>
            </div>
          </div>

          <div className="w-1/5">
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
      <Divider orientation="horizontal" className="mb-2" />
      <div
        className="flex justify-between"
        style={{ maxWidth: "1400px", margin: "0 auto", paddingBottom: 10 }}
      >
        <div className="">© Galsnet 2025</div>
        <div className="">Политика конфиденциальности</div>
      </div>
    </div>
  );
};

export default AppLayout;
