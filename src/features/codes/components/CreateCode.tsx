import Breadcrumbs from "@mui/material/Breadcrumbs";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState, type SubmitEvent } from "react";
import { CodeField } from "./CodeField";
import type { CodeI, CreateCodePayload } from "../schemas/Code";
import { useNavigate } from "react-router";
import { useCreateCode } from "../hooks/useCreateCode";
import CircularProgress from "@mui/material/CircularProgress";

export function CreateCode() {
  const navigate = useNavigate();
  const { mutateAsync: createCode, isPending } = useCreateCode();
  const [payload, setPayload] = useState<CreateCodePayload>({
    titre: "",
    code: "",
  });

  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    await createCode(payload);
    navigate("/codes");
  };

  return (
    <Stack sx={{ gap: 3 }} component="form" onSubmit={onSubmit}>
      <Breadcrumbs aria-label="Fil d'ariane">
        <Link underline="hover" color="inherit" href="/codes">
          Codes
        </Link>
        <Typography sx={{ color: "text.primary" }}>Création</Typography>
      </Breadcrumbs>

      <Stack sx={{ flexDirection: "row", gap: 2, flexWrap: "wrap" }}>
        <TextField
          label={`Nom du code`}
          variant="standard"
          value={payload.titre ?? ""}
          fullWidth
          sx={{ flex: "1 0 200px" }}
          onChange={(event) => {
            setPayload({
              ...payload,
              titre: event.currentTarget.value,
            });
          }}
        />
        <CodeField
          documentId={"code-creation" as CodeI["documentId"]}
          code={payload.code}
          titre="Code"
          fullWidth
          sx={{ flex: "1 0 200px" }}
          onChange={(event) => {
            setPayload({
              ...payload,
              code: event.currentTarget.value,
            });
          }}
        />
      </Stack>

      <Button
        type="submit"
        variant="contained"
        sx={{ marginY: 3 }}
        disabled={isPending}
      >
        {isPending ? (
          <CircularProgress aria-label="Création du code…" size={20} />
        ) : (
          "Créer le code"
        )}
      </Button>
    </Stack>
  );
}
