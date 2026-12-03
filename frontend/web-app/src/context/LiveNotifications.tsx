"use client";

import { useEffect } from "react";
import { toastManager } from "@/components/ui/toast";
import { useSignalR } from "@/context/SignalRContext";
import { getListingDetails } from "@/features/listings/actions";
import { Auction } from "@/lib/types";
import { usdFormatter } from "@/lib/utils";

type AuctionFinishedEvent = {
  itemSold: boolean;
  auctionId: string;
  winner?: string;
  seller: string;
  amount?: number;
};

export default function LiveNotifications() {
  const connection = useSignalR();

  useEffect(() => {
    if (!connection) return;

    const handleAuctionCreated = (auction: Auction) => {
      toastManager.add({
        title: "New auction created",
        description: `${auction.year} ${auction.make} ${auction.model}`,
      });
    };

    const handleAuctionFinished = async (payload: AuctionFinishedEvent) => {
      const result = await getListingDetails(payload.auctionId);
      if (!result.ok) return;

      const auction = result.data;
      const message = payload.itemSold
        ? `Sold to ${payload.winner} for ${usdFormatter.format(payload.amount ?? 0)}`
        : "Reserve not met - listing did not sell";

      toastManager.add({
        title: `${auction.year} ${auction.make} ${auction.model}`,
        description: message,
      });
    };

    connection.on("AuctionCreated", handleAuctionCreated);
    connection.on("AuctionFinished", handleAuctionFinished);

    return () => {
      connection.off("AuctionCreated", handleAuctionCreated);
      connection.off("AuctionFinished", handleAuctionFinished);
    };
  }, [connection]);

  return null;
}
