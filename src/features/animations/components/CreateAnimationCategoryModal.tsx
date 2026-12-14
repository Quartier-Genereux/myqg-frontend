import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { useEffect, useState } from "react";
import { useCreateAnimationCategory } from "../hooks/useCreateAnimationCategory";
import type {
  AnimationCategoryI,
  CreateAnimationCategoryPayload,
} from "../schemas/Animation";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

interface Props {
  open: boolean;
  onClose: (newValue: AnimationCategoryI | null) => void;
  title: string;
}

export function CreateAnimationCategoryModal({ open, title, onClose }: Props) {
  const [payload, setPayload] = useState<CreateAnimationCategoryPayload>({
    type: "public",
    title,
  });
  const { mutateAsync, isPending } = useCreateAnimationCategory();

  useEffect(() => {
    setPayload((prev) => ({ ...prev, title }));
  }, [title]);

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const createdCategory = await mutateAsync(payload);
    onClose(createdCategory);
  };

  const handleClose = () => onClose(null);

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>Création d'une catégorie d'animation</DialogTitle>
      <DialogContent>
        <form
          onSubmit={handleSubmit}
          id="create-animation-category-form"
          style={{ display: "flex", flexDirection: "column", gap: "32px" }}
        >
          <TextField
            label={`Nom de la catégorie`}
            variant="standard"
            value={payload.title}
            fullWidth
            onChange={(event) => {
              setPayload({
                ...payload,
                title: event.currentTarget.value,
              });
            }}
          />
          <FormControl sx={{ flex: 1, minWidth: 100 }} fullWidth>
            <InputLabel>Type</InputLabel>
            <Select
              label="Type"
              fullWidth
              variant="standard"
              value={payload.type}
              onChange={(event) => {
                setPayload({ ...payload, type: event.target.value });
              }}
            >
              <MenuItem value="public">Public</MenuItem>
              <MenuItem value="private">Privative</MenuItem>
              <MenuItem value="internal">Interne</MenuItem>
              <MenuItem value="external">Hors QG</MenuItem>
            </Select>
          </FormControl>
        </form>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose}>Annuler</Button>
        <Button
          type="submit"
          variant="contained"
          form="create-animation-category-form"
          disabled={isPending}
        >
          Créer la catégorie
        </Button>
      </DialogActions>
    </Dialog>
  );
}
