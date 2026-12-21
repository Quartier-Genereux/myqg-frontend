import type { ReactNode } from "react";

type MenuItemBase = {
  label: string;
  icon: ReactNode;
  authorizedRoles: Set<string>;
};

export type MenuLinkItem = MenuItemBase & {
  to: string;
  children?: never;
};

export type MenuItemGroup = MenuItemBase & {
  children: MenuLinkItem[];
  to?: never;
};

export type MenuItem = MenuItemGroup | MenuLinkItem;
