import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { Paperclip } from "lucide-react";
import { useRef, type ChangeEvent } from "react";
import type { MediaI } from "../../media/schemas/Media";

interface Props {
  isPending: boolean;
  value: MediaI | null;
  onChange: (file: File) => void;
}

export function MemoFileField({ isPending, value, onChange }: Props) {
  const inputFileRef = useRef<HTMLInputElement>(null);

  const onFileInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.currentTarget.files && event.currentTarget.files.length > 0) {
      const file = event.currentTarget.files[0];
      onChange(file);
    }
  };

  return (
    <Stack
      sx={{
        flexDirection: { xs: "column", md: "row" },
        gap: 1,
      }}
    >
      <Button
        variant="outlined"
        startIcon={<Paperclip size={20} />}
        onClick={() => inputFileRef.current?.click()}
        disabled={isPending}
      >
        {isPending ? (
          <CircularProgress
            aria-label="Envoie du fichier en cours…"
            size={20}
          />
        ) : (
          "Choisir un fichier…"
        )}
      </Button>
      {value && <Typography>{value.name}</Typography>}
      <input
        type="file"
        onChange={onFileInputChange}
        style={{ display: "none" }}
        ref={inputFileRef}
      />
    </Stack>
  );
}
