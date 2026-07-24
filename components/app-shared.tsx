import type { ReactNode } from "react";
import {
  LayoutGridIcon,
  BarChart3Icon,
  UserRound,
  UserCogIcon,
  StethoscopeIcon,
  PillIcon,
  ClipboardListIcon,
  MapPinnedIcon,
  FileBarChartIcon,
  TrendingUpIcon,
  SettingsIcon,
  HelpCircleIcon,
  BookOpenIcon,
} from "lucide-react";

export type SidebarNavItem = {
  title: string;
  path?: string;
  icon?: ReactNode;
  isActive?: boolean;
  subItems?: SidebarNavItem[];
};

export type SidebarNavGroup = {
  label?: string;
  items: SidebarNavItem[];
};

export const navGroups: SidebarNavGroup[] = [
  {
    label: "Principal",
    items: [
      {
        title: "Dashboard",
        path: "#/dashboard",
        icon: <LayoutGridIcon />,
        isActive: true,
      },
      {
        title: "Análises",
        path: "#/analytics",
        icon: <BarChart3Icon />,
      },
    ],
  },

  {
    label: "Gestão de Doentes",
    items: [
      {
        title: "Pacientes",
        path: "#/patients",
        icon: <UserRound />,
      },
      {
        title: "Diagnósticos",
        path: "#/diagnosis",
        icon: <StethoscopeIcon />,
      },
      {
        title: "Tratamentos",
        path: "#/treatments",
        icon: <PillIcon />,
      },
      {
        title: "Acompanhamento",
        path: "#/follow-up",
        icon: <ClipboardListIcon />,
      },
      {
        title: "Rastreamento",
        path: "#/tracking",
        icon: <MapPinnedIcon />,
      },
    ],
  },

  {
    label: "Relatórios",
    items: [
      {
        title: "Relatórios",
        path: "#/reports",
        icon: <FileBarChartIcon />,
      },
      {
        title: "Indicadores",
        path: "#/indicators",
        icon: <TrendingUpIcon />,
      },
    ],
  },

  {
    label: "Administração",
    items: [
      {
        title: "Utilizadores",
        path: "#/users",
        icon: <UserCogIcon />,
      },
      {
        title: "Configurações",
        path: "#/settings",
        icon: <SettingsIcon />,
      },
    ],
  },
];

export const footerNavLinks: SidebarNavItem[] = [
  {
    title: "Centro de ajuda",
    path: "#/help",
    icon: <HelpCircleIcon />,
  },
];

export const navLinks: SidebarNavItem[] = [
  ...navGroups.flatMap((group) =>
    group.items.flatMap((item) =>
      item.subItems?.length ? [item, ...item.subItems] : [item],
    ),
  ),
  ...footerNavLinks,
];
