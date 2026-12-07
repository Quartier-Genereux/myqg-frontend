import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { useEffect, useState } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string | null;
}

export function CreateSheetCategoryModal({ open, title, onClose }: Props) {
  const [payload, setPayload] = useState({ title: title || "" });

  useEffect(() => {
    setPayload((prev) => ({ ...prev, title: title || "" }));
  }, [title]);

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries((formData as any).entries());
    const email = formJson.email;
    console.log(email);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Création d'une catégorie de fiche</DialogTitle>
      <DialogContent>
        <form onSubmit={handleSubmit} id="create-sheet-category-form">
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
        </form>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Annuler</Button>
        <Button
          type="submit"
          variant="contained"
          form="create-sheet-category-form"
        >
          Créer la catégorie
        </Button>
      </DialogActions>
    </Dialog>
  );
}
