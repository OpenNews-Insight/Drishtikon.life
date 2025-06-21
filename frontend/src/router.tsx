import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import NewsArticleDetails from "./pages/NewsArticleDetails";
import CategoryPage from "./pages/CategoryPage";

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: "/",
        element: <Index />,
      },
      {
        path: "/article/:year/:month/:day/:slug",
        element: <NewsArticleDetails />,
      },
      {
        path: "/category/:category",
        element: <CategoryPage />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
