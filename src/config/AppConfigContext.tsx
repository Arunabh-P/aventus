import Home from "../pages/Home";
import Products from "../pages/Products";
import Profile from "../pages/Profile";
import type { AppConfig } from "../types";

const appConfig: AppConfig = {
  nav: {
    brand: "AVENTUS",
  },
  themes: [
    {
      id: "dark",
      name: "Dark",
      colors: {
        primary: "#E8FF47",
        background: "#0A0A0A",
        foreground: "#F5F5F5",
        border: "rgba(255,255,255,0.1)",
      },
    },
    {
      id: "light",
      name: "Light",
      colors: {
        primary: "#E8FF47",
        background: "#FFFFFF",
        foreground: "#0A0A0A",
        border: "#E5E7EB",
      },
    }
  ],
  defaultTheme: "light",
  pages: [
    {
      id: "home",
      path: "/",
      label: "Home",
      element: Home,
      sections: [
        {
          type: "banner",
          headline: "Aventus Informatics",
          subheadline: "We turn ideas into extraordinary digital products",
          button: { label: "Explore Products", path: "/products" },
        },
      ],
    },
    {
      id: "products",
      path: "/products",
      label: "Products",
      element: Products,
      sections: [
        {
          type: "banner",
          headline: "Products",
          subheadline: "Marvel with Innovative Solutions",
        },
        {
          type: "title",
          headline: "All Products",
        },
      ],
    },
    {
      id: "profile",
      path: "/profile",
      label: "Profile",
      element: Profile,
      sections: [
        {
          type: "title",
          headline: "Profile Details",
        },
      ],
    },
  ],
};

export default appConfig;
