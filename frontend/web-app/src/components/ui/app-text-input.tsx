"use client";

import { FieldValues, useController, UseControllerProps } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "./field";
import { Input } from "./input";
import { Textarea } from "./textarea";

type Props<T extends FieldValues> = {
  label?: string;
  type?: string;
  rows?: number;
  placeholder?: string;
  multiline?: boolean;
  minDate?: Date;
} & UseControllerProps<T>;

export default function AppTextInput<T extends FieldValues>(props: Props<T>) {
  const {
    label,
    multiline,
    rows,
    placeholder,
    type,
    minDate,
    ...controllerProps
  } = props;

  const { field, fieldState } = useController({
    ...controllerProps,
    defaultValue: controllerProps.defaultValue ?? ("" as never),
  });

  return (
    <Field data-invalid={!!fieldState.error}>
      {label && <FieldLabel htmlFor={props.name}>{label}</FieldLabel>}

      {multiline ? (
        <Textarea
          id={props.name}
          rows={rows}
          placeholder={placeholder}
          aria-invalid={!!fieldState.error}
          {...field}
        />
      ) : (
        <Input
          {...field}
          onChange={(e) => {
            const value = e.target.value;
            field.onChange(
              type === "number" && value !== "" ? Number(value) : value
            );
          }}
          id={props.name}
          type={type || "text"}
          placeholder={placeholder}
          min={minDate?.toISOString().slice(0, 16)}
          aria-invalid={!!fieldState.error}
        />
      )}

      <FieldError>{fieldState.error?.message}</FieldError>
    </Field>
  );
}
