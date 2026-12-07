import Autocomplete, { createFilterOptions } from "@mui/material/Autocomplete";

import { useEffect, useState } from "react";
import type { SheetCategoryI } from "../schemas/Memo";
import TextField from "@mui/material/TextField";
import { useCreateSheetCategory } from "../hooks/useCreateSheetCategory";
import { sortByOrder } from "../../common/utils/string-rank";
import { useSheetCategories } from "../hooks/useSheetCategories";

type SheetCategoryOption =
  | ({
      newValue?: never;
    } & SheetCategoryI)
  | {
      newValue: true;
      inputValue: string;
      label: string;
    };

const filter = createFilterOptions<SheetCategoryOption>();

interface Props {
  value: SheetCategoryI | null;
  onChange: (category: SheetCategoryI) => void;
}

export function SheetCategoryAutocomplete({ value, onChange }: Props) {
  const { loading, data: options } = useSheetCategories();
  const validOptions = options as SheetCategoryOption[];

  const [autocompleteValue, setAutocompleteValue] =
    useState<SheetCategoryOption | null>(value);
  const { mutateAsync: createSheetCategory, isPending } =
    useCreateSheetCategory();

  const orderedOptions = options.sort(sortByOrder);
  const lastOption =
    orderedOptions.length > 0
      ? orderedOptions[orderedOptions.length - 1]
      : null;

  useEffect(() => {
    if (value) {
      setAutocompleteValue(value);
    }
  }, [value]);

  const createCategory = async (title: string) => {
    const result = await createSheetCategory({
      title,
      after: lastOption,
    });
    setAutocompleteValue(result);
    onChange(result);
  };

  return (
    <>
      <Autocomplete
        value={autocompleteValue}
        loading={loading || isPending}
        onChange={async (_event, newValue) => {
          if (typeof newValue === "string") {
            setAutocompleteValue({
              newValue: true,
              inputValue: newValue,
              label: `Créer ${newValue}`,
            });
            createCategory(newValue);
          } else if (newValue) {
            setAutocompleteValue(newValue);
            if (newValue?.newValue) {
              createCategory(newValue.inputValue);
            } else {
              onChange(newValue);
            }
          }
        }}
        filterOptions={(options, params) => {
          const filtered = filter(options, params);

          const { inputValue } = params;
          // Suggest the creation of a new value
          const isExisting = options.some(
            (option) => !option.newValue && inputValue === option.title,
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
        id="sheet-category-autocomplete"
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
          return option.title;
        }}
        renderOption={(props, option) => {
          const { key, ...optionProps } = props;
          return (
            <li key={key} {...optionProps}>
              {option.newValue ? option.label : option.title}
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
            label="Catégorie de mémo"
            margin="none"
          />
        )}
      />
    </>
  );
}
