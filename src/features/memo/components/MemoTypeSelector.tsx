import Button from "@mui/material/Button";
import ButtonGroup from "@mui/material/ButtonGroup";
import FormLabel from "@mui/material/FormLabel";
import Stack from "@mui/material/Stack";
import type { MemoType } from "../schemas/Memo";

interface Props {
  value: MemoType;
  onChange: (type: MemoType) => void;
}

export function MemoTypeSelector({ value, onChange }: Props) {
  return (
    <Stack sx={{ gap: 1 }}>
      <FormLabel>Type de fiche</FormLabel>
      <ButtonGroup
        variant="contained"
        disableElevation
        aria-label="Type de fiche"
      >
        <Button
          sx={{ flex: 1 }}
          variant={value === "file" ? "contained" : "outlined"}
          onClick={() => onChange("file")}
        >
          Document
        </Button>
        <Button
          sx={{ flex: 1 }}
          variant={value === "video" ? "contained" : "outlined"}
          onClick={() => onChange("video")}
        >
          Vidéo
        </Button>
      </ButtonGroup>
    </Stack>
  );
}
