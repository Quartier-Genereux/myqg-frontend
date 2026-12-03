import { Stack, styled } from "@mui/material";

const Span = styled("span")(({ theme }) => ({
  width: "48px",
  height: "48px",
  border: `5px solid ${theme.palette.background.paper}`,
  borderBottomColor: theme.palette.primary.main,
  borderRadius: "50%",
  display: "inline-block",
  boxSizing: "border-box",
  animation: "rotation 1s linear infinite",

  "@keyframes rotation": {
    "0%": {
      transform: "rotate(0deg)",
    },
    "100%": {
      transform: "rotate(360deg)",
    },
  },
}));

export function Loader() {
  return (
    <Stack sx={{ alignItems: "center", justifyContent: "center" }}>
      <Span />
    </Stack>
  );
}
