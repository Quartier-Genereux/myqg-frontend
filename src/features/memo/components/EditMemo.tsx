import Stack from "@mui/material/Stack";
import { Loader } from "../../../components/Loader";
import { useMemoSheet } from "../hooks/useMemoSheet";
import type { CreateMemoPayload, MemoSheetI, MemoType } from "../schemas/Memo";
import { useEffect, useState, type SubmitEvent } from "react";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import { SheetCategoryAutocomplete } from "./SheetCategoryAutocomplete";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { MemoTypeSelector } from "./MemoTypeSelector";
import { MemoFileField } from "./MemoFileField";
import { useUploadMedia } from "../../media/hooks/useUploadMedia";
import { useUpdateMemo } from "../hooks/useUpdateMemo";
import { useNavigate } from "react-router";
import { ConfirmationModal } from "../../common/components/ConfirmationModal";
import { useDeleteMemo } from "../hooks/useDeleteMemo";
import { MemoVideoField } from "./MemoVideoField";

interface Props {
  memoId: MemoSheetI["documentId"];
}

export function EditMemo({ memoId }: Props) {
  const navigate = useNavigate();
  const { data: memo, isPending } = useMemoSheet(memoId);
  const [type, setType] = useState<MemoType>("file");
  const [payload, setPayload] = useState<
    CreateMemoPayload & { initialized: boolean }
  >({
    title: "",
    category: null,
    initialized: false,
    after: null,
    video: { source: "youtube", videoId: "" },
  });
  const [displayDeleteConfirmModal, setDisplayDeleteConfirmModal] =
    useState(false);

  const { mutateAsync: updateMemo, isPending: mutationPending } =
    useUpdateMemo(memoId);

  const { mutateAsync: deleteMemo, isPending: delationPending } =
    useDeleteMemo(memoId);

  const {
    mutate: uploadMedia,
    isPending: uploadIsPending,
    data: uploadedMedia,
  } = useUploadMedia();

  useEffect(() => {
    if (memo && !payload.initialized) {
      setPayload({
        title: memo.title,
        category: memo.category,
        initialized: true,
        after: null,
        video: memo.video ?? { source: "youtube", videoId: "" },
      });
      setType(memo.video ? "video" : "file");
    }
  }, [memo]);

  const onSubmit = async (event: SubmitEvent) => {
    event.preventDefault();
    await updateMemo({
      ...payload,
      file: type === "file" ? uploadedMedia || memo?.file : null,
    });
    navigate("/memo");
  };

  const onConfirmDeleteMemo = async () => {
    setDisplayDeleteConfirmModal(false);
    await deleteMemo();
    navigate("/memo");
  };

  if (isPending) return <Loader />;

  return (
    <Stack sx={{ gap: 3 }} component="form" onSubmit={onSubmit}>
      <Breadcrumbs aria-label="Fil d'ariane">
        <Link underline="hover" color="inherit" href="/memo">
          Fiches mémo
        </Link>
        <Typography sx={{ color: "text.primary" }}>{memo?.title}</Typography>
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
          value={uploadedMedia || memo?.file || null}
          isPending={uploadIsPending}
        />
      )}
      {type === "video" && (
        <MemoVideoField
          value={payload.video}
          onChange={(video) => setPayload({ ...payload, video })}
        />
      )}

      <Button
        type="submit"
        variant="contained"
        sx={{ marginY: 3 }}
        disabled={mutationPending || delationPending}
      >
        {mutationPending ? (
          <CircularProgress
            aria-label="Enregistrement de la fiche…"
            size={20}
          />
        ) : (
          "Modifier la fiche"
        )}
      </Button>

      <Button
        type="button"
        variant="contained"
        color="error"
        sx={{ marginY: 3 }}
        disabled={mutationPending || delationPending}
        onClick={() => setDisplayDeleteConfirmModal(true)}
      >
        {delationPending ? (
          <CircularProgress aria-label="Suppression de la fiche…" size={20} />
        ) : (
          "Supprimer la fiche"
        )}
      </Button>

      <ConfirmationModal
        title={`Confirmer la suppression de la fiche ${memo?.title}`}
        message={`Es-tu certain·e de vouloir supprimer la fiche ${memo?.title} ? Cette opération ne pourra pas être annulée.`}
        open={displayDeleteConfirmModal}
        onConfirm={onConfirmDeleteMemo}
        onCancel={() => setDisplayDeleteConfirmModal(false)}
      />
    </Stack>
  );
}
