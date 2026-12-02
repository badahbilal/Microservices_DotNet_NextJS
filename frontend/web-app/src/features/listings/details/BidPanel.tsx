import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Auction, Bid } from "@/lib/types";
import { usdFormatter } from "@/lib/utils";
import BidForm from "./BidForm";
import BidItem from "./BidItem";

type Props = {
  auction: Auction;
  bids: Bid[];
};

export default function BidPanel({ auction, bids }: Props) {
  const highBid = bids.reduce(
    (prev, current) => (prev > current.amount ? prev : current.amount),
    0
  );

  return (
    <Card className="max-h-[80vh]">
      <CardHeader>
        <CardTitle>Bids</CardTitle>
        <CardDescription>
          Minimum next bid is {usdFormatter.format(highBid + 100)}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 px-5 pb-5 overflow-y-auto">
        <BidForm auctionId={auction.id} highBid={highBid} />
        {bids.map((bid) => (
          <BidItem key={bid.id} bid={bid} />
        ))}
      </CardContent>
    </Card>
  );
}
