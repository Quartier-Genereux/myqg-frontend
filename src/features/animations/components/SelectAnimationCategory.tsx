import type { AnimationCategoryI } from "../schemas/Animation";
import type { SxProps, Theme } from "@mui/material/styles";
import TextField from "@mui/material/TextField";
import Autocomplete, { createFilterOptions } from "@mui/material/Autocomplete";
import { useState } from "react";
import { CreateAnimationCategoryModal } from "./CreateAnimationCategoryModal";

interface Props {
  value: AnimationCategoryI | null;
  options: AnimationCategoryI[];
  onChange: (category: AnimationCategoryI) => void;
  loading: boolean;
  required?: boolean;
  sx?: SxProps<Theme>;
}

type AnimationCategoryOption =
  | ({
      newValue?: never;
    } & AnimationCategoryI)
  | {
      newValue: true;
      inputValue: string;
      label: string;
    };

const filter = createFilterOptions<AnimationCategoryOption>();

export function SelectAnimationCategory({
  value,
  onChange,
  options,
  required,
  sx,
}: Props) {
  const [autocompleteValue, setAutocompleteValue] =
    useState<AnimationCategoryOption | null>(value);
  const validOptions = options as AnimationCategoryOption[];

  console.log("autocompleteValue", autocompleteValue);
  return (
    <>
      <CreateAnimationCategoryModal
        title={autocompleteValue?.newValue ? autocompleteValue.inputValue : ""}
        open={!!autocompleteValue?.newValue}
        onClose={setAutocompleteValue}
      />
      <Autocomplete
        value={autocompleteValue}
        loading={false}
        onChange={async (_event, newValue) => {
          if (typeof newValue === "string") {
            setAutocompleteValue({
              newValue: true,
              inputValue: newValue,
              label: `Créer ${newValue}`,
            });
          } else if (newValue) {
            setAutocompleteValue(newValue);
            if (!newValue?.newValue) {
              onChange(newValue);
            }
          }
        }}
        filterOptions={(options, params) => {
          const filtered = filter(options, params);

          const { inputValue } = params;
          // Suggest the creation of a new value
          const isExisting = options.some(
            (option) => !option.newValue && inputValue === option.name,
          );
          if (inputValue !== "" && !isExisting) {
            filtered.push({
              newValue: true,
              label: `Créer "${inputValue}"`,
              inputValue,
            });
          }

          return filtered;
        }}
        selectOnFocus
        clearOnBlur
        handleHomeEndKeys
        sx={sx}
        aria-required={required}
        id="animation-category-autocomplete"
        options={validOptions}
        getOptionLabel={(option) => {
          // Value selected with enter, right from the input
          if (typeof option === "string") {
            return option;
          }
          if (option.newValue) {
            return option.inputValue;
          }
          // Regular option
          return option.name ?? "";
        }}
        renderOption={(props, option) => {
          const { key, ...optionProps } = props;
          return (
            <li key={key} {...optionProps}>
              {option.newValue ? option.label : option.name}
            </li>
          );
        }}
        freeSolo
        fullWidth
        resetHighlightOnMouseLeave
        renderInput={(params) => (
          <TextField
            {...params}
            variant="standard"
            label="Catégorie de l'animation"
            margin="none"
            required={required}
          />
        )}
      />
    </>
  );
}
