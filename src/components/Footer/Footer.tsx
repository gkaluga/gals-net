import { Divider, Image } from "@heroui/react";
import { FaVk } from "react-icons/fa";
import { RiTelegram2Fill } from "react-icons/ri";
import { Link } from "react-router";

const Footer = () => {
  const footerSections = [
    {
      title: "Услуги",
      items: [
        { name: "Интернет", link: "/internet" },
        { name: "Телевидение", link: "/tv" },
        { name: "Домофоны", link: "/intercom" },
        { name: "Камеры", link: "/cameras" },
      ],
    },
    {
      title: "Компания",
      items: [
        { name: "Акции", link: "/actions" },
        { name: "Новости", link: "/news" },
        { name: "О компании", link: "/about" },
      ],
    },
  ];
  return (
    <>
      {/* Разделитель */}
      <Divider orientation="horizontal" className="mb-5 mt-5" />

      {/* Основной футер */}
      <div style={{ maxWidth: "1400px", margin: "0 auto", overflow: "hidden" }}>
        <div className="flex flex-col sm:flex-row pb-5">
          <div className="hidden sm:block sm:w-1/5">
            <Image isBlurred src="../../public/LogoGals.png" />
          </div>

          {footerSections.map((section, index) => (
            <div key={index} className="w-full sm:w-1/5 p-4 sm:px-0">
              <div className="space-y-1">
                <h4 className="text-lg mb-4 font-bold">{section.title}</h4>
              </div>
              <div className="flex flex-col space-y-4 text-small">
                {section.items.map((item, idx) => (
                  <Link
                    to={item.link}
                    className="cursor-pointer hover:underline"
                    key={idx}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className="w-full sm:w-1/5 p-4 sm:px-0">
            <div className="space-y-1">
              <h4 className="text-lg mb-4 font-bold">Контакты</h4>
            </div>
            <div className="flex flex-col space-y-4 text-small">
              <a
                type="tel"
                href="tel:+7 (999) 999-99-99"
                className="cursor-pointer hover:underline"
              >
                Телефон: +7 (999) 999-99-99
              </a>
              <p>Почта: galsnet@yandex.ru</p>
            </div>
          </div>

          <div className="w-full sm:w-1/5 p-4 sm:px-0">
            <div className="space-y-1">
              <h4 className="text-lg mb-4 font-bold">Социальные сети</h4>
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
    </>
  );
};

export default Footer;
