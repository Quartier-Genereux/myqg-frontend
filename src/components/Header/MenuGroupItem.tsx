import { Fragment, useRef, useState } from "react";
import { MenuLink, StyledMenuItem } from "./StyledMenuItem";
import Stack from "@mui/material/Stack";
import type { MenuItemGroup } from "./MenuItem";
import { ChevronDown } from "lucide-react";
import Popper from "@mui/material/Popper";
import Grow from "@mui/material/Grow";
import Paper from "@mui/material/Paper";
import ClickAwayListener from "@mui/material/ClickAwayListener";
import MenuList from "@mui/material/MenuList";
import { NavLink } from "react-router";
import ListItemButton from "@mui/material/ListItemButton";
import type { UserWithVolunteerI } from "../../features/auth/schemas/User";

interface Props {
  item: MenuItemGroup;
  user?: UserWithVolunteerI | null;
}

export function MenuGroupItem({ item, user }: Props) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);

  const authonrizedChildren = item.children.filter((menuItem) =>
    user?.volunteer?.roles.some((role) =>
      menuItem.authorizedRoles.has(role.name),
    ),
  );

  function handleListKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Tab") {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === "Escape") {
      setOpen(false);
    }
  }
  return (
    <Fragment>
      <StyledMenuItem disablePadding>
        <MenuLink ref={anchorRef} onClick={() => setOpen(!open)}>
          <Stack
            sx={{
              flexDirection: "row",
              gap: 1,
              alignItems: "center",
            }}
          >
            <span>{item.label}</span>
            <ChevronDown size={20} />
          </Stack>
        </MenuLink>
      </StyledMenuItem>
      <Popper
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        placement="bottom-start"
        transition
        disablePortal
      >
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{
              transformOrigin:
                placement === "bottom-start" ? "left top" : "left bottom",
            }}
          >
            <Paper>
              <ClickAwayListener onClickAway={handleClose}>
                <MenuList
                  autoFocusItem={open}
                  aria-labelledby="composition-button"
                  sx={{ padding: 0 }}
                  onKeyDown={handleListKeyDown}
                >
                  {authonrizedChildren.map((child) => (
                    <StyledMenuItem
                      key={child.to}
                      onClick={handleClose}
                      disablePadding
                    >
                      <ListItemButton component={NavLink} to={child.to}>
                        {child.label}
                      </ListItemButton>
                    </StyledMenuItem>
                  ))}
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </Fragment>
  );
}
