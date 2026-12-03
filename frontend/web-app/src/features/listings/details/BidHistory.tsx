"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSignalR } from "@/context/SignalRContext";
import { Bid } from "@/lib/types";
import BidItem from "./BidItem";

type Props = {
  auctionId: string;
  initialBids: Bid[];
};

export default function BidHistory({ auctionId, initialBids }: Props) {
  const connection = useSignalR();
  const [bids, setBids] = useState(initialBids);
  const [newBidId, setNewBidId] = useState<string | null>(null);
  const bidsRef = useRef(bids);
  bidsRef.current = bids;

  useEffect(() => {
    setBids(initialBids);
  }, [initialBids]);

  useEffect(() => {
    if (!connection) return;

    const handleBidPlaced = (bid: Bid) => {
      if (bid.auctionId !== auctionId) return;
      if (bidsRef.current.some((b) => b.id === bid.id)) return;

      setBids((prev) => [bid, ...prev]);
      setNewBidId(bid.id);
    };

    connection.on("BidPlaced", handleBidPlaced);

    return () => {
      connection.off("BidPlaced", handleBidPlaced);
    };
  }, [connection, auctionId]);

  return (
    <div className="overflow-y-auto space-y-4 max-h-[60vh] scrollbar-none">
      {bids.length === 0 ? (
        <p className="text-muted-foreground text-center py-4">
          There are no bids for this item yet
        </p>
      ) : (
        <AnimatePresence initial={false}>
          {bids.map((bid) => {
            const isNew = bid.id === newBidId;
            return (
              <motion.div
                key={bid.id}
                layout
                initial={isNew ? { opacity: 0, x: -40 } : false}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  layout: { duration: 0.4, ease: "easeOut" },
                  opacity: { duration: 0.3, delay: isNew ? 0.4 : 0 },
                  x: { duration: 0.3, delay: isNew ? 0.4 : 0 },
                }}
              >
                <BidItem bid={bid} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      )}
    </div>
  );
}
