import { Link as RouterLink } from "react-router";
import { forwardRef, type ComponentProps } from "react";

type RouterLinkProps = ComponentProps<typeof RouterLink>;

export const LinkBehavior = forwardRef<
  HTMLAnchorElement,
  Omit<RouterLinkProps, "to"> & { href: RouterLinkProps["to"] }
>((props, ref) => {
  const { href, ...other } = props;
  return <RouterLink ref={ref} to={href} {...other} />;
});
