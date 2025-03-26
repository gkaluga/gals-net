import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import AppLayout from "./components/AppLayout/AppLayout";
import Home from "./pages/home/Home";
import NewsPage from "./pages/news/NewsPage";
import Intercom from "./pages/intercom/Intercom";
import NotFound from "./pages/notFound/NotFound";
import NewsItem from "./pages/newsItem/NewsItem";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: (
        <AppLayout>
          <Home />
        </AppLayout>
      ),
    },
    {
      path: "/news",
      element: (
        <AppLayout>
          <NewsPage />
        </AppLayout>
      ),
    },
    {
      path: "/news/:id",
      element: (
        <AppLayout>
          <NewsItem />
        </AppLayout>
      ),
    },
    {
      path: "/intercom",
      element: (
        <AppLayout>
          <Intercom />
        </AppLayout>
      ),
    },
    {
      path: "*",
      element: (
        <AppLayout>
          <NotFound />
        </AppLayout>
      ),
    },
  ]);

  return <RouterProvider router={router} />;
}

export default App;
