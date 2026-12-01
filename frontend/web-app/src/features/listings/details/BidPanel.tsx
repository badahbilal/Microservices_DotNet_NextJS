import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Bid } from "@/lib/types";
import BidForm from "./BidForm";
import BidItem from "./BidItem";

type Props = {
  auctionId: string;
  bids: Bid[];
};

export default function BidPanel({ auctionId, bids }: Props) {
  return (
    <Card className="max-h-[80vh]">
      <CardHeader>
        <CardTitle>Bids</CardTitle>
        <CardDescription>Minimum next bid is $200</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 px-5 pb-5 overflow-y-auto">
        <BidForm auctionId={auctionId} highBid={100} />
        {bids.map((bid) => (
          <BidItem key={bid.id} bid={bid} />
        ))}
      </CardContent>
    </Card>
  );
}
