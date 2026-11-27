"use client";

import AppConfirmDialog from "@/components/ui/app-confirm-dialog";
import { Button } from "@/components/ui/button";
import { toastManager } from "@/components/ui/toast";
import { Auction } from "@/lib/types";
import { useRouter } from "next/navigation";
import { deleteListing } from "../actions";

type Props = {
  auction: Auction;
};

export default function DeleteButton({ auction }: Props) {
  const router = useRouter();

  const handleDelete = async () => {
    const result = await deleteListing(auction.id);

    if (!result.ok) {
      toastManager.add({
        type: "error",
        title: result.status.toString(),
        description: result.error,
      });
      return false;
    }

    router.push("/");
    return true;
  };

  return (
    <AppConfirmDialog
      trigger={<Button variant="destructive">Delete</Button>}
      onConfirmAction={handleDelete}
    />
  );
}
