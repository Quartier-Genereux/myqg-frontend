import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { useState, type SubmitEvent } from "react";
import type { CreateVolunteerPayload } from "../schemas/Volunteer";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import Button from "@mui/material/Button";
import { MuiTelInput } from "mui-tel-input";
import { useCreateVolunteerProfile } from "../hooks/useCreateVolunteerProfile";
import CircularProgress from "@mui/material/CircularProgress";

export function CreateVolunteerProfile() {
  const { mutate, isPending, isSuccess } = useCreateVolunteerProfile();
  const [payload, setPayload] = useState<CreateVolunteerPayload>({
    firstName: "",
    lastName: "",
    pronouns: "",
    phone: "",
  });
  const onSubmit = (event: SubmitEvent) => {
    event.preventDefault();
    mutate(payload);
  };
  return (
    <Stack sx={{ gap: 2 }} component="form" onSubmit={onSubmit}>
      <Typography variant="h2">Termine ton inscription</Typography>
      <Stack sx={{ flexDirection: "row", flexWrap: "wrap", gap: 2 }}>
        <TextField
          label={`Prénom`}
          variant="standard"
          value={payload.firstName ?? ""}
          placeholder="Louise"
          fullWidth
          margin="none"
          required
          sx={{ flex: "1 0 200px" }}
          helperText="Il sera utilisé pour t'identifier sur la plateforme avec l'initiale de ton nom"
          autoFocus
          onChange={(event) => {
            setPayload({
              ...payload,
              firstName: event.currentTarget.value,
            });
          }}
        />
        <TextField
          label={`Nom`}
          variant="standard"
          value={payload.lastName ?? ""}
          placeholder="Michelle"
          required
          margin="none"
          fullWidth
          sx={{ flex: "1 0 200px" }}
          helperText="Seule l'initiale de ton nom sera visible par tous les bénévoles"
          onChange={(event) => {
            setPayload({
              ...payload,
              lastName: event.currentTarget.value,
            });
          }}
        />
      </Stack>
      <Stack sx={{ flexDirection: "row", flexWrap: "wrap", gap: 2 }}>
        <TextField
          label={`Tes pronoms`}
          variant="standard"
          value={payload.pronouns ?? ""}
          placeholder="iel / il / elle…"
          fullWidth
          margin="none"
          sx={{ flex: "1 0 200px" }}
          helperText="Pour permettre aux autres bénévoles de te genrer correctement"
          onChange={(event) => {
            setPayload({
              ...payload,
              pronouns: event.currentTarget.value,
            });
          }}
        />
        <MuiTelInput
          label="Téléphone"
          helperText="Visible uniquement par la capitainerie et le responsable d'un service (GO) pour lequel tu es bénévole"
          value={payload.phone}
          onChange={(phone) => setPayload({ ...payload, phone })}
          variant="standard"
          sx={{ flex: "1 0 200px" }}
          fullWidth
          margin="none"
          defaultCountry="FR"
        />
      </Stack>
      <DatePicker
        label="Anniversaire"
        value={payload.birthday ?? null}
        onChange={(value) => setPayload({ ...payload, birthday: dayjs(value) })}
        disableFuture
        slotProps={{
          textField: {
            variant: "standard",
            margin: "none",
            helperText:
              "On sait jamais, t'auras peut-être une surprise… ¯\\_(ツ)_/¯",
          },
        }}
      />

      <Button
        type="submit"
        variant="contained"
        sx={{ marginY: 3 }}
        disabled={isPending}
      >
        {isPending ? (
          <CircularProgress aria-label="Création du profile…" size={20} />
        ) : (
          "Enregistrer"
        )}
      </Button>
    </Stack>
  );
}
