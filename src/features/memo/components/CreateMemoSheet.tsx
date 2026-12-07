import Breadcrumbs from "@mui/material/Breadcrumbs";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useRef, useState, type ChangeEvent, type SubmitEvent } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import type { CreateMemoPayload, MemoType } from "../schemas/Memo";
import { SheetCategoryAutocomplete } from "./SheetCategoryAutocomplete";
import { useUploadMedia } from "../../media/hooks/useUploadMedia";
import { useCreateMemo } from "../hooks/useCreateMemo";
import { MemoTypeSelector } from "./MemoTypeSelector";
import { useLastMemo } from "../hooks/useLastMemo";
import { useNavigate } from "react-router";
import { MemoFileField } from "./MemoFileField";
import { MemoVideoField } from "./MemoVideoField";

export function CreateMemoSheet() {
  const navigate = useNavigate();
  const [type, setType] = useState<MemoType>("file");
  const [payload, setPayload] = useState<CreateMemoPayload>({
    title: "",
    category: null,
    after: null,
    video: {
      videoId: "",
      source: "youtube",
    },
  });
  const inputFileRef = useRef<HTMLInputElement>(null);

  const {
    mutate: uploadMedia,
    isPending: uploadIsPending,
    data: uploadedMedia,
  } = useUploadMedia();
  const { mutateAsync: createMemo, isPending } = useCreateMemo();
  const { data: lastMemo, loading: lastMemoLoaded } = useLastMemo();
  const isReady = () => {
    if (isPending) return false;
    if (type === "file") {
      return !!uploadedMedia;
    } else {
      if (payload.video.source === "peertube") {
        return !payload.video.domainName;
      }
      return !!payload.video.videoId;
    }
  };

  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    if (lastMemoLoaded) return;
    if (isReady()) {
      await createMemo({ ...payload, file: uploadedMedia!, after: lastMemo });
      navigate("/memo");
    }
  };

  const onFileInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.currentTarget.files && event.currentTarget.files.length > 0) {
      const file = event.currentTarget.files[0];
      uploadMedia(file);
    }
  };

  return (
    <Stack sx={{ gap: 3 }} component="form" onSubmit={onSubmit}>
      <Breadcrumbs aria-label="Fil d'ariane">
        <Link underline="hover" color="inherit" href="/memo">
          Fiches mémo
        </Link>
        <Typography sx={{ color: "text.primary" }}>Création</Typography>
      </Breadcrumbs>

      <Stack sx={{ flexDirection: "row", gap: 2, flexWrap: "wrap" }}>
        <TextField
          label={`Nom de la fiche`}
          variant="standard"
          value={payload.title ?? ""}
          fullWidth
          sx={{ flex: "1 0 200px" }}
          margin="none"
          onChange={(event) => {
            setPayload({
              ...payload,
              title: event.currentTarget.value,
            });
          }}
        />
        <SheetCategoryAutocomplete
          value={payload.category}
          onChange={(category) => setPayload({ ...payload, category })}
        />
      </Stack>

      <MemoTypeSelector value={type} onChange={setType} />
      {type === "file" && (
        <MemoFileField
          onChange={uploadMedia}
          value={uploadedMedia || null}
          isPending={uploadIsPending}
        />
      )}
      {type === "video" && (
        <MemoVideoField
          value={payload.video}
          onChange={(video) => setPayload({ ...payload, video })}
        />
      )}

      <input
        type="file"
        onChange={onFileInputChange}
        style={{ display: "none" }}
        ref={inputFileRef}
      />

      <Button
        type="submit"
        variant="contained"
        sx={{ marginY: 3 }}
        disabled={
          isPending ||
          (!uploadedMedia && !payload.video.videoId) ||
          (payload.video.source === "peertube" && !payload.video.domainName)
        }
      >
        {isPending ? (
          <CircularProgress aria-label="Création de la fiche mémo…" size={20} />
        ) : (
          "Créer la fiche"
        )}
      </Button>
    </Stack>
  );
}
