import { Skeleton } from "@mui/material";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { CodeField } from "./CodeField";
import CircularProgress from "@mui/material/CircularProgress";

import { useCode } from "../hooks/useCode";
import { type CreateCodePayload, type CodeI } from "../schemas/Code";
import { useEffect, useState, type SubmitEvent } from "react";
import { useUpdateCode } from "../hooks/useUpdateCode";
import { useNavigate } from "react-router";

interface Props {
  codeId: CodeI["documentId"];
}

export function EditCode({ codeId }: Props) {
  const { data: code } = useCode(codeId);
  const [payload, setPayload] = useState<
    CreateCodePayload & { initialized: boolean }
  >({ titre: "", code: "", initialized: false });

  const { mutateAsync, isPending } = useUpdateCode(codeId);
  const navigate = useNavigate();

  useEffect(() => {
    if (code && !payload.initialized) {
      setPayload({
        titre: code.titre ?? "",
        code: code.code ?? "",
        initialized: true,
      });
    }
  }, [code]);

  if (!payload.initialized) {
    return (
      <Stack sx={{ gap: 3 }}>
        <Breadcrumbs aria-label="Fil d'ariane">
          <Link underline="hover" color="inherit" href="/codes">
            Codes
          </Link>
          <Typography sx={{ color: "text.primary" }}>Édition</Typography>
        </Breadcrumbs>

        <Stack sx={{ flexDirection: "row", gap: 2, flexWrap: "wrap" }}>
          <Skeleton height="48px" sx={{ flex: "1 0 200px" }} />
          <Skeleton height="48px" sx={{ flex: "1 0 200px" }} />
        </Stack>
        <Skeleton height="36px" sx={{ flex: "0 0 36px" }} />
      </Stack>
    );
  }

  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    await mutateAsync(payload);
    navigate("/codes");
  };

  return (
    <Stack sx={{ gap: 3 }} component="form" onSubmit={onSubmit}>
      <Breadcrumbs aria-label="Fil d'ariane">
        <Link underline="hover" color="inherit" href="/codes">
          Codes
        </Link>
        <Typography sx={{ color: "text.primary" }}>{code?.titre}</Typography>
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
          <CircularProgress aria-label="Enregistrement du code…" size={20} />
        ) : (
          "Modifier le code"
        )}
      </Button>
    </Stack>
  );
}
