import TextField from "@mui/material/TextField";
import { type ChangeEvent, type ComponentProps } from "react";
import { NumericFormat } from "react-number-format";

type Props = {
  value: number | null;
  onChange: (value: number) => void;
} & Omit<ComponentProps<typeof TextField>, "value" | "onChange">;

export function AmountField({
  value,
  onChange,
  label,
  helperText,
  required,
  variant,
  fullWidth,
}: Props) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(parseInt(event.target.value));
  };

  return (
    <NumericFormat
      value={value?.toFixed(2) || ""}
      onChange={handleChange}
      customInput={TextField}
      thousandSeparator=" "
      decimalSeparator=","
      valueIsNumericString
      decimalScale={2}
      suffix=" €"
      variant={variant}
      label={label}
      helperText={helperText}
      required={required}
      fullWidth={fullWidth}
    />
  );
}
