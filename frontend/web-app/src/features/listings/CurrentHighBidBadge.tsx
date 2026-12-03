"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { useSignalR } from "@/context/SignalRContext";
import { Bid } from "@/lib/types";
import { usdFormatter } from "@/lib/utils";

type Props = {
  auctionId: string;
  amount?: number;
  reservePrice: number;
};

export default function CurrentHighBidBadge({
  auctionId,
  amount,
  reservePrice,
}: Props) {
  const connection = useSignalR();
  const [currentBid, setCurrentBid] = useState(amount);

  useEffect(() => {
    if (!connection) return;

    const handleBidPlaced = (bid: Bid) => {
      if (bid.auctionId !== auctionId) return;
      if (!bid.bidStatus.includes("Accepted")) return;

      setCurrentBid(bid.amount);
    };

    connection.on("BidPlaced", handleBidPlaced);

    return () => {
      connection.off("BidPlaced", handleBidPlaced);
    };
  }, [auctionId, connection]);

  const text = currentBid ? usdFormatter.format(currentBid) : "No bids";

  return (
    <div
      className={clsx(
        "border-2 border-white text-white py-1 px-2 rounded-lg",
        {
          "bg-green-600": currentBid && currentBid >= reservePrice,
          "bg-amber-600": currentBid && currentBid < reservePrice,
          "bg-red-600": !currentBid,
        }
      )}
    >
      {text}
    </div>
  );
}
