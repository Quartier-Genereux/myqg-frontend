import { Route, Routes } from "react-router";
import { AuthLayout } from "./layouts/AuthLayout";
import { RequireAuth } from "./features/auth/RequireAuth";
import { AuthProvider } from "./features/auth/AuthProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AppLayout } from "./layouts/AppLayout";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import type { LinkProps } from "@mui/material/Link";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";

import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { AuthorizationGuard } from "./features/auth/components/AuthorizationGuard";

import dayjs from "dayjs";
import updateLocale from "dayjs/plugin/updateLocale";
import { LinkBehavior } from "./components/LinkBehavior";
import { lazy, Suspense } from "react";
import { Loader } from "./components/Loader";
import { RegistrationCompleteGuard } from "./components/RegistrationCompleteGuard";

import "dayjs/locale/fr";
import "react-time-ago/locale/fr";

const Login = lazy(() =>
  import("./routes/Login").then((module) => ({
    default: module.Login,
  })),
);
const Register = lazy(() =>
  import("./routes/Register").then((module) => ({
    default: module.Register,
  })),
);
const ForgotPassword = lazy(() =>
  import("./routes/ForgotPassword").then((module) => ({
    default: module.ForgotPassword,
  })),
);
const ShiftCreation = lazy(() =>
  import("./routes/ShiftCreation").then((module) => ({
    default: module.ShiftCreation,
  })),
);
const Planning = lazy(() =>
  import("./routes/Planning").then((module) => ({
    default: module.Planning,
  })),
);
const ShiftEdition = lazy(() =>
  import("./routes/ShiftEdition").then((module) => ({
    default: module.ShiftEdition,
  })),
);
const AnimationCreation = lazy(() =>
  import("./routes/AnimationCreation").then((module) => ({
    default: module.AnimationCreation,
  })),
);
const AnimationEdition = lazy(() =>
  import("./routes/AnimationEdition").then((module) => ({
    default: module.AnimationEdition,
  })),
);
const Animations = lazy(() =>
  import("./routes/Animations").then((module) => ({
    default: module.Animations,
  })),
);
const CodeEdition = lazy(() =>
  import("./routes/CodeEdition").then((module) => ({
    default: module.CodeEdition,
  })),
);
const CodeCreation = lazy(() =>
  import("./routes/CodeCreation").then((module) => ({
    default: module.CodeCreation,
  })),
);
const Codes = lazy(() =>
  import("./routes/Codes").then((module) => ({
    default: module.Codes,
  })),
);

const Memos = lazy(() =>
  import("./routes/Memos").then((module) => ({
    default: module.Memos,
  })),
);
const MemoCreation = lazy(() =>
  import("./routes/MemoCreation").then((module) => ({
    default: module.MemoCreation,
  })),
);
const MemoEdition = lazy(() =>
  import("./routes/MemoEdition").then((module) => ({
    default: module.MemoEdition,
  })),
);

const Users = lazy(() =>
  import("./routes/Users").then((module) => ({
    default: module.Users,
  })),
);
const UsersEvents = lazy(() =>
  import("./routes/UserEvents").then((module) => ({
    default: module.UserEvents,
  })),
);
const User = lazy(() =>
  import("./routes/User").then((module) => ({
    default: module.User,
  })),
);

const Home = lazy(() =>
  import("./routes/Home").then((module) => ({
    default: module.Home,
  })),
);

dayjs.extend(updateLocale);
dayjs.updateLocale("fr-FR", {
  weekStart: 1,
});

const theme = createTheme({
  palette: {
    primary: { main: "#36478f", contrastText: "#ffffff" },
    secondary: { main: "#1cafaf", light: "#c3e8e5" },
    error: { main: "#eb7748", light: "#ffd9c2", contrastText: "#ffffff" },
    warning: { main: "#e4bb0b", light: "#f7e79f" },
  },
  typography: {
    h1: {
      fontSize: "24px",
    },
    h2: {
      fontSize: "22px",
    },
    h3: {
      fontSize: "20px",
    },
    h4: {
      fontSize: "20px",
      margin: "16px 0 0",
    },
  },
  components: {
    MuiTableCell: {
      styleOverrides: {
        root: {
          padding: "4px 8px",
        },
      },
    },
    MuiLink: {
      defaultProps: {
        component: LinkBehavior,
      } as LinkProps,
    },
    MuiButtonBase: {
      defaultProps: {
        LinkComponent: LinkBehavior,
      },
    },
    MuiPagination: {
      styleOverrides: {
        ul: {
          justifyContent: "center",
        },
      },
    },
    MuiTablePagination: {
      styleOverrides: {
        toolbar: {
          display: "flex",
          flexWrap: "wrap",
        },
      },
    },
  },
});

const queryClient = new QueryClient();

function App() {
  return (
    <ThemeProvider theme={theme}>
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="fr">
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <Suspense fallback={<Loader />}>
              <Routes>
                <Route element={<AuthLayout />}>
                  <Route path="login" element={<Login />} />
                  <Route path="register" element={<Register />} />
                  <Route path="reset-password" element={<ForgotPassword />} />
                </Route>
                <Route element={<RequireAuth />}>
                  <Route element={<AppLayout />}>
                    <Route element={<RegistrationCompleteGuard />}>
                      <Route
                        path="shifts"
                        element={<AuthorizationGuard role="Capitainerie" />}
                      >
                        <Route path="create" element={<ShiftCreation />} />
                        <Route path=":shiftId" element={<ShiftEdition />} />
                      </Route>

                      <Route path="animations">
                        <Route
                          element={<AuthorizationGuard role="Animation" />}
                        >
                          <Route
                            path="create"
                            element={<AnimationCreation />}
                          />
                          <Route
                            path=":animationId"
                            element={<AnimationEdition />}
                          />
                        </Route>
                        <Route index element={<Animations />} />
                      </Route>

                      <Route path="planning" element={<Planning />} />

                      <Route
                        path="codes"
                        element={<AuthorizationGuard role="GO" />}
                      >
                        <Route element={<AuthorizationGuard role="Codes" />}>
                          <Route path="create" element={<CodeCreation />} />
                          <Route path=":codeId" element={<CodeEdition />} />
                        </Route>
                        <Route index element={<Codes />} />
                      </Route>

                      <Route path="memo">
                        <Route
                          element={<AuthorizationGuard role="Capitainerie" />}
                        >
                          <Route path="create" element={<MemoCreation />} />
                          <Route path=":memoId" element={<MemoEdition />} />
                        </Route>
                        <Route index element={<Memos />} />
                      </Route>

                      <Route path="users">
                        <Route
                          element={<AuthorizationGuard role="Administratif" />}
                        >
                          <Route path="events" element={<UsersEvents />} />
                          <Route path=":userId" element={<User />} />
                        </Route>
                        <Route index element={<Users />} />
                      </Route>

                      <Route index element={<Home />} />
                    </Route>
                  </Route>
                </Route>
              </Routes>
            </Suspense>
          </AuthProvider>
        </QueryClientProvider>
      </LocalizationProvider>
    </ThemeProvider>
  );
}

export default App;
