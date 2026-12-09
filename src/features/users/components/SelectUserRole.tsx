import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";

import type { RoleI } from "../../auth/schemas/User";
import { useUserRoles } from "../../auth/hooks/useUserRoles";
import { Chip, Stack } from "@mui/material";

interface Props {
  value: RoleI[];
  onChange: (values: RoleI[]) => void;
}

export function SelectUserRole({ value, onChange }: Props) {
  const { data, isPending } = useUserRoles();
  const selectedIds = value.map((role) => role.documentId);
  return (
    <Select
      label="Rôle"
      autoWidth
      sx={{ flex: "1 0 200px" }}
      variant="standard"
      multiple
      disabled={isPending}
      value={selectedIds}
      onChange={(event) => {
        console.log("onChange", event.target.value);
        if (Array.isArray(event.target.value) && data) {
          console.log(
            data.data.filter((role) =>
              event.target.value.includes(role.documentId),
            ),
          );
          onChange(
            data.data.filter((role) =>
              event.target.value.includes(role.documentId),
            ),
          );
        }
      }}
      renderValue={() => (
        <Stack sx={{ flexWrap: "wrap", gap: 0.5, flexDirection: "row" }}>
          {value.map((value) => (
            <Chip key={value.documentId} label={value.name} />
          ))}
        </Stack>
      )}
    >
      {data?.data.map((option) => (
        <MenuItem
          key={option.documentId}
          value={option.documentId}
          selected={value.some((role) => role.documentId === option.documentId)}
        >
          {option.name}
        </MenuItem>
      ))}
    </Select>
  );
}
