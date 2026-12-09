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
  CalendarDays,
  KeyRound,
  LogOut,
  Menu,
  PartyPopper,
  UsersRound,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../features/auth/AuthContext";
import { styled } from "@mui/material/styles";
import { NavLink } from "react-router";

const menu = [
  {
    label: "Planning",
    to: "/planning",
    icon: <CalendarDays />,
    authorizedRoles: new Set(["BG", "GO", "Animation"]),
  },
  {
    label: "Animations",
    to: "/animations",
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
    label: "Bénévoles",
    to: "/users",
    icon: <UsersRound />,
    authorizedRoles: new Set(["Capitainerie"]),
  },
];

const MenuList = styled(List)({
  margin: 0,
  padding: 0,
  alignSelf: "stretch",
  display: "flex",
  flexDirection: "row",
  alignItems: "stretch",
});

const MenuItem = styled(ListItem)({
  display: "flex",
  alignItems: "stretch",
  justifyContent: "stretch",
});

const MenuLink = styled(ListItemButton)(({ theme }) => ({
  "&.active": {
    backgroundColor: theme.palette.primary.dark,
    color: theme.palette.primary.contrastText,
    fontWeight: 500,
  },
})) as typeof ListItemButton;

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
      <Typography variant="h6" sx={{ my: 2 }}>
        MyQG
      </Typography>
      <Divider />
      <List>
        {authonrizedMenu.map((item) => (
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
        ))}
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
              MyQG
            </Typography>
            <MenuList sx={{ display: { xs: "none", md: "flex" } }}>
              {authonrizedMenu.map((item) => (
                <MenuItem key={item.to} disablePadding>
                  <MenuLink component={NavLink} to={item.to}>
                    {item.label}
                  </MenuLink>
                </MenuItem>
              ))}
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
