import type { ComponentType } from "react";

export interface Theme {
  id: string;
  name: string;
  colors: {
    primary: string;
    background: string;
    foreground: string;
    border: string;
  };
}
export interface NavConfig {
  brand: string;
}
export interface Banner {
  type: "banner";
  headline: string;
  subheadline: string;
  button?: { label: string; path: string };
}
export interface TitleSection {
  type: "title";
  headline: string;
  description?: string;
}
export type Section = TitleSection | Banner;

export interface PageConfig {
  id: string;
  path: string;
  label: string;
  element: ComponentType;
  sections: Section[];
}

export interface AppConfig {
  nav: NavConfig;
  themes: Theme[];
  defaultTheme: string;
  pages: PageConfig[];
}

export interface Product {
  id: string;
  name: string;
  description: string;
}

export interface UserProfile {
  name: string;
  location: string;
  about: string;
}
