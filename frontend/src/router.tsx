import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import HomePage from "./pages/HomePage";
import CategoryPage from "./pages/CategoryPage";
import NewsArticlePage from "./pages/NewsArticlePage";
import NotFound from "./layout/erro-page-layout";
import DrishtikonPricingPlanPage from "./pages/DrishtikonPricingPlanPage";

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/article/:year/:month/:day/:slug",
        element: <NewsArticlePage />,
      },
      {
        path: "/category/:category",
        element: <CategoryPage />,
      },

      {
        path: "subscribe",
        element: <DrishtikonPricingPlanPage />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
