import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import type { AnimationCategoryI } from "../schemas/Animation";
import type { SxProps, Theme } from "@mui/material/styles";

interface Props {
  value: AnimationCategoryI | null;
  options: AnimationCategoryI[];
  onChange: (category: AnimationCategoryI) => void;
  loading: boolean;
  required?: boolean;
  sx?: SxProps<Theme>;
}

export function SelectAnimationCategory({
  value,
  onChange,
  options,
  required,
  sx,
}: Props) {
  return (
    <FormControl sx={sx} required={required}>
      <InputLabel>Catégorie</InputLabel>
      <Select
        label="Catégorie"
        fullWidth
        variant="standard"
        value={value?.documentId ?? ""}
        onChange={(event) => {
          const newValue =
            typeof event.target.value === "string"
              ? options.find((r) => r.documentId === event.target.value)
              : event.target.value;
          if (!newValue) return;
          onChange(newValue);
        }}
      >
        {options.map((option) => (
          <MenuItem value={option.documentId}>{option.name}</MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
