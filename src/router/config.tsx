import type { RouteObject } from "react-router-dom";
import Layout from "@/components/feature/Layout";
import Home from "@/pages/home/page";
import Products from "@/pages/produtos/page";
import ProductDetail from "@/pages/produto/page";
import Packs from "@/pages/packs/page";
import Goals from "@/pages/objetivos/page";
import About from "@/pages/sobre/page";
import Policies from "@/pages/politicas/page";
import Checkout from "@/pages/checkout/page";
import Confirmation from "@/pages/confirmacao/page";
import Offline from "@/pages/offline/page";
import NotFound from "@/pages/NotFound";

const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/produtos", element: <Products /> },
      { path: "/produtos/:slug", element: <ProductDetail /> },
      { path: "/packs", element: <Packs /> },
      { path: "/objetivos", element: <Goals /> },
      { path: "/sobre", element: <About /> },
      { path: "/politicas", element: <Policies /> },
      { path: "/checkout", element: <Checkout /> },
      { path: "/confirmacao/:orderNumber", element: <Confirmation /> },
      { path: "/offline", element: <Offline /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];

export default routes;