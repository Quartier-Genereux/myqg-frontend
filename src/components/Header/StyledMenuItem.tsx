import { styled } from "@mui/material/styles";

import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";

export const MenuList = styled(List)({
  margin: 0,
  padding: 0,
  alignSelf: "stretch",
  display: "flex",
  flexDirection: "row",
  alignItems: "stretch",
});

export const StyledMenuItem = styled(ListItem)({
  display: "flex",
  alignItems: "stretch",
  justifyContent: "stretch",
});

export const MenuLink = styled(ListItemButton)(({ theme }) => ({
  "&.active": {
    backgroundColor: theme.palette.primary.dark,
    color: theme.palette.primary.contrastText,
    fontWeight: 500,
  },
})) as typeof ListItemButton;

