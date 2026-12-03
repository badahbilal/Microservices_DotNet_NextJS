import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { getCurrentUser } from "@/lib/auth";
import { Auction, Bid } from "@/lib/types";
import BidPanelContent from "./BidPanelContent";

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
      </CardHeader>
      <BidPanelContent
        auction={auction}
        bids={bids}
        initialHighBid={highBid}
        isLoggedIn={isLoggedIn}
        isSeller={isSeller}
        isSold={isSold}
      />
    </Card>
  );
}
