import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import AppLayout from "./components/GeneralsComponents/AppLayout/AppLayout";
import Home from "./pages/home/Home";
import NewsPage from "./pages/news/NewsPage";
import Intercom from "./pages/intercom/Intercom";
import NotFound from "./pages/notFound/NotFound";
import NewsItem from "./pages/newsItem/NewsItem";
import About from "./pages/about/About";
import Business from "./pages/business/Business";
import Promos from "./pages/promos/Promos";
import Login from "./pages/login/Login";
import Profile from "./pages/profile/Profile";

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
      path: "/about",
      element: (
        <AppLayout>
          <About />
        </AppLayout>
      ),
    },
    {
      path: "/business",
      element: (
        <AppLayout>
          <Business />
        </AppLayout>
      ),
    },
    {
      path: "/promos",
      element: (
        <AppLayout>
          <Promos />
        </AppLayout>
      ),
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/profile",
      element: (
        <AppLayout>
          <Profile />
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
