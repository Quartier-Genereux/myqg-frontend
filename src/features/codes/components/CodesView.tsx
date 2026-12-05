import Stack from "@mui/material/Stack";
import type { CodeI } from "../schemas/Code";
import { Code } from "./Code";
import { useAuth } from "../../auth/AuthContext";
import { userHasRole } from "../../auth/schemas/userHasRole";

interface Props {
  codes: CodeI[];
}

export function CodesView({ codes }: Props) {
  const { user } = useAuth();
  const canEdit = user ? userHasRole(user, "Codes") : false;
  return (
    <Stack sx={{ gap: 4 }}>
      {codes.map((code) => (
        <Code code={code} key={code.documentId} enableEdition={canEdit} />
      ))}
    </Stack>
  );
}
