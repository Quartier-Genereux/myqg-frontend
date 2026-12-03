import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";

import { useState, type SubmitEvent } from "react";
import { forgotPassword } from "../features/auth/api/forgotPassword";
import { Navigate, useSearchParams } from "react-router";
import { ResetPassword } from "../features/auth/components/ResetPassword";
import { Link } from "@mui/material";

export function ForgotPassword() {
  const [searchParams] = useSearchParams();
  const code = searchParams.get("code");

  const [email, setEmail] = useState<string>("");
  const [completed, setCompleted] = useState(false);
  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    await forgotPassword(email);
    setCompleted(true);
  };

  if (code) {
    return <ResetPassword code={code} />;
  }
  if (completed) return <Navigate to="/" />;
  return (
    <Container component="form" onSubmit={onSubmit}>
      <Stack sx={{ gap: 2 }}>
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
          autoFocus
        />
        <Button type="submit" fullWidth variant="contained">
          Réinitialiser mon mot de passe
        </Button>
        <Link href="/login">En fait c'est bon je connais mon mot de passe</Link>
      </Stack>
    </Container>
  );
}
