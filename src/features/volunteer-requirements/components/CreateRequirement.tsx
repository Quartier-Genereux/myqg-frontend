import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import { Trash } from "lucide-react";
import type { CreateRequirementI } from "../schemas/CreateRequirement";
import { useUserRoles } from "../../auth/hooks/useUserRoles";

interface Props {
  requirement: CreateRequirementI;
  onChange: (requirement: CreateRequirementI) => void;
  onDelete: () => void;
}

export function CreateRequirement({ requirement, onChange, onDelete }: Props) {
  const { data: userRoles } = useUserRoles();
  return (
    <Stack sx={{ gap: 2, flexDirection: "row" }}>
      <FormControl sx={{ flex: 1, minWidth: 100 }}>
        <InputLabel>Rôle</InputLabel>
        <Select
          label="Rôle"
          fullWidth
          variant="standard"
          value={requirement.role.documentId}
          onChange={(event) => {
            const newRole =
              typeof event.target.value === "string"
                ? userRoles?.data.find(
                    (r) => r.documentId === event.target.value,
                  )
                : event.target.value;
            if (!newRole) return;
            onChange({
              ...requirement,
              role: newRole,
            });
          }}
        >
          {userRoles?.data.map((userRole) => (
            <MenuItem value={userRole.documentId}>{userRole.name}</MenuItem>
          ))}
        </Select>
      </FormControl>
      <TextField
        label={`Nombre minimum de ${requirement.role.name}`}
        variant="standard"
        type="number"
        required
        value={requirement.minVolunteers}
        onChange={(event) => {
          onChange({
            ...requirement,
            minVolunteers: parseInt(event.currentTarget.value),
          });
        }}
      />
      <TextField
        label={`Nombre maximum de ${requirement.role.name}`}
        variant="standard"
        type="number"
        value={requirement.maxVolunteers ?? null}
        onChange={(event) => {
          const maxVolunteers = parseInt(event.currentTarget.value);
          onChange({
            ...requirement,
            maxVolunteers:
              isNaN(maxVolunteers) || maxVolunteers <= 0
                ? undefined
                : maxVolunteers,
          });
        }}
      />
      <IconButton onClick={onDelete}>
        <Trash />
      </IconButton>
    </Stack>
  );
}
