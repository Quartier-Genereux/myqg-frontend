import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";

import { useState, type SubmitEvent } from "react";
import { useAuth } from "../features/auth/AuthContext";
import { useNavigate } from "react-router";
import { Link } from "@mui/material";

export function Register() {
  const { register } = useAuth();
  const [username, setUsername] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [confirmation, setConfirmation] = useState<string>("");
  const navigate = useNavigate();
  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    await register({ email, username, password });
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
          label="Nom d'utilisateur·trice"
          helperText="Utiliser Prénom + Initiale du nom"
          slotProps={{ input: { "aria-label": "Nom d'utilisateur·trice" } }}
          name="username"
          autoFocus
        />
        <TextField
          value={email}
          onChange={(e) => setEmail(e.currentTarget.value)}
          margin="none"
          required
          fullWidth
          label="E-mail"
          slotProps={{ input: { "aria-label": "E-mail" } }}
          name="email"
          autoComplete="email"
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
        <TextField
          value={confirmation}
          onChange={(e) => setConfirmation(e.currentTarget.value)}
          margin="none"
          required
          fullWidth
          name="password"
          label="Confirmer le mot de passe"
          slotProps={{ input: { "aria-label": "Confirmer le mot de passe" } }}
          type="password"
          autoComplete="none"
        />
        <Button
          type="submit"
          fullWidth
          variant="contained"
          disabled={
            !username || !email || !password || password !== confirmation
          }
        >
          Inscription
        </Button>
        <Link href="/login">Retour au login</Link>
      </Stack>
    </Container>
  );
}
