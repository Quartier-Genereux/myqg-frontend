import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { useState, type SubmitEvent } from "react";
import { resetPassword } from "../api/resetPassword";
import { useNavigate } from "react-router";

interface Props {
  code: string;
}

export function ResetPassword({ code }: Props) {
  const [password, setPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const navigate = useNavigate();
  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    await resetPassword({
      code,
      password,
      passwordConfirmation: confirmPassword,
    });
    navigate("/", { replace: true });
  };

  return (
    <Container component="form" onSubmit={onSubmit}>
      <Stack sx={{ gap: 2 }}>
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
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.currentTarget.value)}
          margin="none"
          required
          fullWidth
          name="confirm-password"
          label="Confirmer mot de passe"
          slotProps={{
            input: { "aria-label": "Confirmer votre mot de passe" },
          }}
          type="password"
          autoComplete="none"
        />
        <Button type="submit" fullWidth variant="contained">
          Définir un nouveau mot de passe
        </Button>
      </Stack>
    </Container>
  );
}
