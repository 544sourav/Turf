// src/data/moreMenuData.ts
import { Ionicons } from "@expo/vector-icons";

export interface MoreMenuItem {
  id: string;
  icon: React.ComponentProps<typeof Ionicons>["name"];
  label: string;
  route?: string;
}

export const moreMenuData: MoreMenuItem[] = [
  {
    id: "feedback",
    icon: "thumbs-up-outline",
    label: "Your feedback",
    route: "/feedback",
  },
  {
    id: "about",
    icon: "information-circle-outline",
    label: "About",
    route: "/about",
  },
  {
    id: "send-feedback",
    icon: "create-outline",
    label: "Send feedback",
  },
  {
    id: "safety",
    icon: "alert-circle-outline",
    label: "Report a safety emergency",
  },
  {
    id: "accessibility",
    icon: "accessibility-outline",
    label: "Accessibility",
  },
  {
    id: "settings",
    icon: "settings-outline",
    label: "Settings",
    route: "/settings",
  },
  {
    id: "logout",
    icon: "log-out-outline",
    label: "Log out",
  },
];
