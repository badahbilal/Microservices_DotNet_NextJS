"use client";

import { useEffect, useState } from "react";
import { Gavel } from "lucide-react";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { CardContent, CardDescription } from "@/components/ui/card";
import { useSignalR } from "@/context/SignalRContext";
import { Auction, Bid } from "@/lib/types";
import { usdFormatter } from "@/lib/utils";
import BidForm from "./BidForm";
import BidHistory from "./BidHistory";

type Props = {
  bids: Bid[];
  auction: Auction;
  isSeller: boolean;
  initialHighBid: number;
  isSold: boolean;
  isLoggedIn: boolean;
};

export default function BidPanelContent({
  bids,
  auction,
  isSeller,
  initialHighBid,
  isSold,
  isLoggedIn,
}: Props) {
  const connection = useSignalR();
  const [highBid, setHighBid] = useState(initialHighBid);

  useEffect(() => {
    if (!connection) return;

    const handleBidPlaced = (bid: Bid) => {
      if (bid.auctionId !== auction.id) return;
      if (!bid.bidStatus.includes("Accepted")) return;

      setHighBid((prev) => (bid.amount > prev ? bid.amount : prev));
    };

    connection.on("BidPlaced", handleBidPlaced);

    return () => {
      connection.off("BidPlaced", handleBidPlaced);
    };
  }, [auction.id, connection]);

  return (
    <>
      <CardDescription className="px-6">
        Minimum next bid is{" "}
        <span className="font-bold text-foreground">
          {usdFormatter.format(highBid + 100)}
        </span>
      </CardDescription>
      <CardContent className="space-y-4 px-5 pb-5">
        {isSeller ? (
          <Alert>
            <Gavel className="h-4 w-4" />
            <AlertTitle>
              This item is currently {isSold ? "sold" : "unsold"}
            </AlertTitle>
          </Alert>
        ) : (
          <BidForm
            auctionId={auction.id}
            highBid={highBid}
            isLoggedIn={isLoggedIn}
          />
        )}
        <BidHistory auctionId={auction.id} initialBids={bids} />
      </CardContent>
    </>
  );
}
