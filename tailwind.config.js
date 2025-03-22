import { heroui } from "@heroui/react";

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {},
  },
  darkMode: "class", // Включаем поддержку темной темы через класс
  plugins: [
    heroui({
      themes: {
        // Светлая тема (основная)
        light: {
          extend: "light", // Наследуем значения из светлой темы
          colors: {
            background: "#f4f6f7", // Фоновый цвет
            subbackground: '#b1b1b1',
            foreground: "#2c3e50", // Цвет текста
            primary: {
              "50": "#f4e7ff",
              "100": "#e4c6ff",
              "200": "#d4a4ff",
              "300": "#c583ff",
              "400": "#b561ff",
              "500": "#a540ff",
              "600": "#8835d2",
              "700": "#6b2aa6",
              "800": "#4e1e79",
              "900": "#32134d",
              foreground: "#ffffff",
              DEFAULT: "#a540ff"
            },
            focus: "#9C7DFF", // Цвет фокуса (более светлый оттенок)
          },
          layout: {
            disabledOpacity: "0.4", // Прозрачность для отключенных элементов
            radius: {
              small: "4px", // Маленький радиус скругления
              medium: "8px", // Средний радиус скругления
              large: "12px", // Большой радиус скругления
            },
            borderWidth: {
              small: "1px", // Маленькая толщина границы
              medium: "2px", // Средняя толщина границы
              large: "3px", // Большая толщина границы
            },
          },
          scrollbar: {
            'scrollbar-track': 'bg-gray-100 dark:bg-gray-800',
            'scrollbar-thumb': 'bg-gray-400 dark:bg-gray-500',
          },
        },
        // Темная тема
        dark: {
          extend: "dark", // Наследуем значения из темной темы
          colors: {
            background: "#121212", // Фоновый цвет (темный)
            subbackground: '#3f3f46',
            foreground: "#ffffff", // Цвет текста (светлый)
            primary: {
              "50": "#f4e7ff",
              "100": "#e4c6ff",
              "200": "#d4a4ff",
              "300": "#c583ff",
              "400": "#b561ff",
              "500": "#a540ff",
              "600": "#8835d2",
              "700": "#6b2aa6",
              "800": "#4e1e79",
              "900": "#32134d",
              foreground: "#ffffff", // Цвет текста для основного цвета
              DEFAULT: "#a540ff" // Основной цвет остается прежним
            },
            focus: "#bb86fc", // Цвет фокуса (более светлый оттенок)
          },
          layout: {
            disabledOpacity: "0.4", // Прозрачность для отключенных элементов
            radius: {
              small: "4px", // Маленький радиус скругления
              medium: "8px", // Средний радиус скругления
              large: "12px", // Большой радиус скругления
            },
            borderWidth: {
              small: "1px", // Маленькая толщина границы
              medium: "2px", // Средняя толщина границы
              large: "3px", // Большая толщина границы
            },
          },
          scrollbar: {
            'scrollbar-track': 'bg-gray-100 dark:bg-gray-800',
            'scrollbar-thumb': 'bg-gray-400 dark:bg-gray-500',
          },
        },
      },
    }),
  ],
};

