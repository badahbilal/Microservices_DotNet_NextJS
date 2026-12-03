"use client";

import AppTextInput from "@/components/ui/app-text-input";
import { Button } from "@/components/ui/button";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import { toastManager } from "@/components/ui/toast";
import { FetchResult } from "@/lib/fetch-wrapper";
import { Auction } from "@/lib/types";
import { toDatetimeLocal } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useEffect, useTransition } from "react";
import { FieldValues, useForm } from "react-hook-form";
import { createListing, updateListing } from "./actions";

type Props = {
  auction?: Auction;
};

export default function AuctionForm({ auction }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const {
    control,
    handleSubmit,
    setFocus,
    reset,
    formState: { isSubmitting, isValid, isDirty },
  } = useForm();

  useEffect(() => {
    if (auction) {
      reset({
        ...auction,
        auctionEnd: toDatetimeLocal(auction.auctionEnd),
      });
    }
  }, [auction, reset]);

  useEffect(() => {
    setFocus("make");
  }, [setFocus]);

  const onSubmit = (data: FieldValues) => {
    const auctionValues = {
      ...data,
      reservePrice: data.reservePrice || 0,
      auctionEnd: new Date(data.auctionEnd).toISOString(),
    };

    startTransition(async () => {
      let result: FetchResult<Auction | void>;
      let id = auction?.id ?? null;

      if (auction) {
        result = await updateListing(auctionValues);
      } else {
        result = await createListing(auctionValues);
        if (result.ok && result.data) {
          id = result.data.id;
        }
      }

      if (!result.ok) {
        toastManager.add({
          type: "error",
          title: result.status.toString(),
          description: result.error,
        });
      } else {
        router.push(`/listings/${id}`);
      }
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <FieldSet>
        <FieldGroup>
          <div className="grid grid-cols-2 gap-4">
            <AppTextInput
              control={control}
              name="make"
              label="Make of car"
              placeholder="Ferrari"
              rules={{ required: "Make is required" }}
            />

            <AppTextInput
              control={control}
              name="model"
              label="Model of car"
              placeholder="Testarossa"
              rules={{ required: "Model is required" }}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <AppTextInput
              control={control}
              name="color"
              label="Color of car"
              placeholder="Red"
              rules={{ required: "Color is required" }}
            />

            <AppTextInput
              control={control}
              name="year"
              label="Year of manufacture"
              type="number"
              placeholder="1984"
              rules={{ required: "Year is required" }}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <AppTextInput
              control={control}
              name="mileage"
              label="How many miles on the clock?"
              type="number"
              placeholder="1000"
              rules={{ required: "Mileage is required" }}
            />

            <AppTextInput
              control={control}
              name="auctionEnd"
              label="When do you want the auction to finish?"
              type="datetime-local"
              minDate={new Date()}
              rules={{
                required: "Auction end date/time is required",
                validate: (value) =>
                  new Date(value) > new Date() ||
                  "Auction end date must be in the future",
              }}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <AppTextInput
              control={control}
              name="reservePrice"
              label="Do you want a reserve price? (Leave empty if no reserve)"
              type="number"
              placeholder="0"
            />

            <AppTextInput
              control={control}
              name="imageUrl"
              label="Image URL of the car"
              placeholder="https://image.com"
              rules={{ required: "Image URL is required" }}
            />
          </div>

          <AppTextInput
            control={control}
            name="description"
            label="Description"
            placeholder="Enter description"
            multiline={true}
            rows={4}
            rules={{
              required: "Description is required",
              minLength: {
                value: 3,
                message: "Description must be at least 3 characters",
              },
            }}
          />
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
        <Button
          disabled={isSubmitting || isPending || !isDirty || !isValid}
          type="submit"
          variant="default"
        >
          {isPending ? "Submitting..." : "Submit"}
        </Button>
      </div>
    </form>
  );
}
