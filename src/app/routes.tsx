import { createBrowserRouter } from "react-router";

// Layouts
import CustomerLayout from "./layouts/CustomerLayout";
import AdminLayout from "./layouts/AdminLayout";

// Customer Pages
import Home from "./pages/customer/Home";
import Shop from "./pages/customer/Shop";
import ProductDetail from "./pages/customer/ProductDetail";
import Offers from "./pages/customer/Offers";
import NewArrivals from "./pages/customer/NewArrivals";
import Contact from "./pages/customer/Contact";

// Admin Pages
import AdminLogin from "./pages/admin/Login";
import DashboardHome from "./pages/admin/DashboardHome";
import ProductsManagement from "./pages/admin/ProductsManagement";
import OrdersManagement from "./pages/admin/OrdersManagement";
import SettingsPage from "./pages/admin/SettingsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: CustomerLayout,
    children: [
      { index: true, Component: Home },
      { path: "shop", Component: Shop },
      { path: "product/:id", Component: ProductDetail },
      { path: "offers", Component: Offers },
      { path: "new-arrivals", Component: NewArrivals },
      { path: "contact", Component: Contact },
    ],
  },
  {
    path: "/admin/login",
    Component: AdminLogin,
  },
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      { index: true, Component: DashboardHome },
      { path: "products", Component: ProductsManagement },
      { path: "orders", Component: OrdersManagement },
      { path: "settings", Component: SettingsPage },
    ],
  },
]);
