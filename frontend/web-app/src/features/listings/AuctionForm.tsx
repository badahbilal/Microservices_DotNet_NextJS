"use client";

import { Button } from "@/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SyntheticEvent } from "react";

export default function AuctionForm() {
  const onSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());
    console.log(data);
  };

  return (
    <form onSubmit={onSubmit}>
      <FieldSet>
        <FieldGroup>
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <FieldLabel htmlFor="make">Make</FieldLabel>
              <Input id="make" name="make" placeholder="Ferrari" type="text" />
            </Field>

            <Field>
              <FieldLabel htmlFor="model">Model</FieldLabel>
              <Input id="model" name="model" placeholder="Testarossa" type="text" />
            </Field>
          </div>
        </FieldGroup>
      </FieldSet>

      <div className="flex justify-end gap-3 mt-4">
        <Button type="button" variant="outline">
          Cancel
        </Button>
        <Button type="submit" variant="default">
          Submit
        </Button>
      </div>
    </form>
  );
}
