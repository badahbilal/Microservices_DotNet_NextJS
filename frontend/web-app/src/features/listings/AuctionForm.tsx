"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { FieldValues, useForm } from "react-hook-form";

export default function AuctionForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setFocus,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    setFocus("make");
  }, [setFocus]);

  const onSubmit = (data: FieldValues) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FieldSet>
        <FieldGroup>
          <div className="grid grid-cols-2 gap-4">
            <Field data-invalid={!!errors.make}>
              <FieldLabel htmlFor="make">Make</FieldLabel>
              <Input
                id="make"
                type="text"
                placeholder="Ferrari"
                aria-invalid={!!errors.make}
                {...register("make", { required: "Make is required" })}
              />
              <FieldError>{errors.make?.message as string}</FieldError>
            </Field>

            <Field data-invalid={!!errors.model}>
              <FieldLabel htmlFor="model">Model</FieldLabel>
              <Input
                id="model"
                type="text"
                placeholder="Testarossa"
                aria-invalid={!!errors.model}
                {...register("model", { required: "Model is required" })}
              />
              <FieldError>{errors.model?.message as string}</FieldError>
            </Field>
          </div>
        </FieldGroup>
      </FieldSet>

      <div className="flex justify-end gap-3 mt-4">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
        >
          Cancel
        </Button>
        <Button type="submit" variant="default">
          Submit
        </Button>
      </div>
    </form>
  );
}
