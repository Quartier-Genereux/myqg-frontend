import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import {
  BookText,
  CalendarClock,
  CalendarDays,
  KeyRound,
  LogOut,
  Menu,
  NotebookText,
  PartyPopper,
  PiggyBank,
  UserRoundShield,
  UsersRound,
} from "lucide-react";
import { Fragment, useState } from "react";
import { useAuth } from "../../features/auth/AuthContext";
import { NavLink } from "react-router";
import type { MenuItem } from "./MenuItem";
import { MenuLink, MenuList, StyledMenuItem } from "./StyledMenuItem";
import { MenuGroupItem } from "./MenuGroupItem";

const menu: MenuItem[] = [
  {
    label: "Planning",
    to: "/planning",
    icon: <CalendarDays />,
    authorizedRoles: new Set(["BG", "GO", "Animation"]),
  },
  {
    label: "Programmation",
    to: "/programmation",
    icon: <PartyPopper />,
    authorizedRoles: new Set(["BG", "GO", "Animation"]),
  },
  {
    label: "Codes",
    to: "/codes",
    icon: <KeyRound />,
    authorizedRoles: new Set(["GO", "Codes"]),
  },
  {
    label: "Fiches",
    to: "/memo",
    icon: <BookText />,
    authorizedRoles: new Set(["BG", "Capitainerie"]),
  },
  {
    label: "Équipes",
    icon: <UserRoundShield />,
    authorizedRoles: new Set(["Capitainerie", "Finances", "Appro"]),
    children: [
      {
        label: "Bénévoles",
        to: "/users",
        icon: <UsersRound />,
        authorizedRoles: new Set(["Capitainerie"]),
      },
      {
        label: "Appro",
        to: "/appro",
        icon: <NotebookText />,
        authorizedRoles: new Set(["Appro"]),
      },
      {
        label: "Finances",
        to: "/finances",
        icon: <PiggyBank />,
        authorizedRoles: new Set(["Finances"]),
      },
      {
        label: "Périodes de fermeture",
        to: "/closing-periods",
        icon: <CalendarClock />,
        authorizedRoles: new Set(["Animation"]),
      },
    ],
  },
];

export function Header() {
  const { logout, user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  const authonrizedMenu = menu.filter((menuItem) =>
    user?.volunteer?.roles.some((role) =>
      menuItem.authorizedRoles.has(role.name),
    ),
  );

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center" }}>
      <NavLink to="/" style={{ textDecoration: "none", color: "inherit" }}>
        <Typography variant="h6" sx={{ my: 2 }}>
          MyQG
        </Typography>
      </NavLink>
      <Divider />
      <List>
        {authonrizedMenu.map((item) =>
          item.to !== undefined ? (
            <ListItem key={item.to} disablePadding>
              <ListItemButton
                component={NavLink}
                to={item.to}
                sx={{ textAlign: "left" }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ) : (
            <Fragment key={item.label}>
              <ListItem>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItem>
              <ListItem>
                <List sx={{ marginTop: 0, paddingTop: 0 }}>
                  {item.children
                    .filter((menuItem) =>
                      user?.volunteer?.roles.some((role) =>
                        menuItem.authorizedRoles.has(role.name),
                      ),
                    )
                    .map((child) => (
                      <ListItem key={child.to} disablePadding>
                        <ListItemButton
                          component={NavLink}
                          to={child.to}
                          sx={{ textAlign: "left" }}
                        >
                          <ListItemIcon>{child.icon}</ListItemIcon>
                          <ListItemText primary={child.label} />
                        </ListItemButton>
                      </ListItem>
                    ))}
                </List>
              </ListItem>
            </Fragment>
          ),
        )}
      </List>
    </Box>
  );
  const container =
    window !== undefined ? () => window.document.body : undefined;

  return (
    <>
      <AppBar position="sticky" sx={{ marginBottom: 5 }}>
        <Container>
          <Toolbar disableGutters sx={{ gap: 2 }}>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              <NavLink
                to="/"
                style={{ color: "inherit", textDecoration: "none" }}
              >
                MyQG
              </NavLink>
            </Typography>
            <MenuList sx={{ display: { xs: "none", md: "flex" } }}>
              {authonrizedMenu.map((item) =>
                item.to !== undefined ? (
                  <StyledMenuItem key={item.to} disablePadding>
                    <MenuLink component={NavLink} to={item.to}>
                      {item.label}
                    </MenuLink>
                  </StyledMenuItem>
                ) : (
                  <MenuGroupItem key={item.label} item={item} user={user} />
                ),
              )}
            </MenuList>
            <IconButton
              onClick={logout}
              color="inherit"
              aria-label="Se déconnecter"
              title="Se déconnecter"
            >
              <LogOut />
            </IconButton>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="end"
              onClick={handleDrawerToggle}
              sx={{ display: { md: "none" } }}
            >
              <Menu />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>
      <nav>
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          anchor="right"
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: "block", md: "none" },
            "& .MuiDrawer-paper": {
              boxSizing: "border-box",
              width: 300,
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
    </>
  );
}
