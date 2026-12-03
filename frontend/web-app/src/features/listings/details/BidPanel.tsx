import { Gavel } from "lucide-react";
import { Alert, AlertTitle } from "@/components/ui/alert";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { Auction, Bid } from "@/lib/types";
import { usdFormatter } from "@/lib/utils";
import BidForm from "./BidForm";
import BidHistory from "./BidHistory";

type Props = {
  auction: Auction;
  bids: Bid[];
};

export default async function BidPanel({ auction, bids }: Props) {
  const user = await getCurrentUser();
  const isSeller = user?.username === auction.seller;
  const isLoggedIn = !!user;
  const isSold = (auction.currentHighBid ?? 0) >= auction.reservePrice;

  const highBid = bids.reduce(
    (prev, current) => (prev > current.amount ? prev : current.amount),
    0
  );

  return (
    <Card className="max-h-[80vh]">
      <CardHeader>
        <CardTitle>Bids</CardTitle>
        <CardDescription>
          Minimum next bid is{" "}
          <span className="font-bold text-foreground">
            {usdFormatter.format(highBid + 100)}
          </span>
        </CardDescription>
      </CardHeader>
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
    </Card>
  );
}
