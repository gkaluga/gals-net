import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import AppLayout from "./components/AppLayout/AppLayout";
import Home from "./pages/home/Home";
import NewsPage from "./pages/news/NewsPage";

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
  ]);

  return <RouterProvider router={router} />;
}

export default App;
