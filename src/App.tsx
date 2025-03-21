import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import AppLayout from "./components/AppLayout/AppLayout";
import Home from "./pages/home/Home";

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
  ]);

  return <RouterProvider router={router} />;
}

export default App;
