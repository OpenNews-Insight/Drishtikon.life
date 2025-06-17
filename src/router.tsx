import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import NewsDetails from "./pages/NewsDetails";

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: "/",
        element: <Index />,
      },
      {
        path: "/news/:year/:month/:day/:slug",
        element: <NewsDetails />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
