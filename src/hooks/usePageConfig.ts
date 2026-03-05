import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import type { PageConfig, Section } from "../types";
import { useAppConfig } from "./useAppConfig";

interface UsePageConfigReturn {
  page: PageConfig | undefined;
  sections: Section[];
  allPages: PageConfig[];
  isCurrentPage: (path: string) => boolean;
}

export function usePageConfig(): UsePageConfigReturn {
  const { config } = useAppConfig();
  const { pathname } = useLocation();

  const page = useMemo(
    () => config.pages.find((p) => p.path === pathname),
    [config.pages, pathname],
  );

  const sections = useMemo(() => page?.sections ?? [], [page]);

  return {
    page,
    sections,
    allPages: config.pages,
    isCurrentPage: (path: string) => pathname === path,
  };
}
