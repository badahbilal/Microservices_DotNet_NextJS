import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bid } from "@/lib/types";

type Props = {
  bids: Bid[];
};

export default function BidPanel({ bids }: Props) {
  return (
    <Card className="max-h-[80vh]">
      <CardHeader>
        <CardTitle>Bids</CardTitle>
      </CardHeader>
      <CardContent>
        {bids.map((bid) => (
          <p key={bid.id}>
            {bid.amount} - {bid.bidder}
          </p>
        ))}
      </CardContent>
    </Card>
  );
}
