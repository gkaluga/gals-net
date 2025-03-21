import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HeroUIProvider } from "@heroui/react";
import { ThemeProvider } from "next-themes";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider attribute="class">
      <HeroUIProvider className="gals-net" locale="ru-RU">
        <main className="gals-net text-foreground bg-background">
          <App />
        </main>
      </HeroUIProvider>
    </ThemeProvider>
  </StrictMode>
);
