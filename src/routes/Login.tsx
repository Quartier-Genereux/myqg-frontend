import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";

import { useState, type SubmitEvent } from "react";
import { useAuth } from "../features/auth/AuthContext";
import { useNavigate } from "react-router";
import { Link } from "@mui/material";

export function Login() {
  const { login } = useAuth();
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const navigate = useNavigate();
  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    await login(username, password);
    navigate("/");
  };
  return (
    <Container component="form" onSubmit={onSubmit}>
      <Stack sx={{ gap: 2 }}>
        <TextField
          value={username}
          onChange={(e) => setUsername(e.currentTarget.value)}
          margin="none"
          required
          fullWidth
          label="E-mail"
          slotProps={{ input: { "aria-label": "E-mail" } }}
          name="email"
          autoComplete="email"
          autoFocus
        />
        <TextField
          value={password}
          onChange={(e) => setPassword(e.currentTarget.value)}
          margin="none"
          required
          fullWidth
          name="password"
          label="Mot de passe"
          slotProps={{ input: { "aria-label": "Mot de passe" } }}
          type="password"
          autoComplete="current-password"
        />
        <Button type="submit" fullWidth variant="contained">
          Connexion
        </Button>
        <Link href="/reset-password">Mot de passe oublié ?</Link>
      </Stack>
    </Container>
  );
}
