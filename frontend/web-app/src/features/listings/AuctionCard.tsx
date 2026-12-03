import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Auction } from "@/lib/types";
import { User } from "lucide-react";
import Link from "next/link";
import CarImage from "./CarImage";
import CountdownTimer from "./CountdownTimer";
import CurrentHighBidBadge from "./CurrentHighBidBadge";

type Props = {
  auction: Auction;
};

export default function AuctionCard({ auction }: Props) {
  return (
    <Link
      className="block transition-transform duration-200 hover:-translate-y-1"
      href={`/listings/${auction.id}`}
    >
      <Card className="relative mx-auto w-full pt-0">
        <div className="relative">
          <CarImage imageUrl={auction.imageUrl} />
          <Badge className="absolute top-2 right-2" variant="secondary">
            <User />
            {auction.seller}
          </Badge>
          <div className="absolute bottom-2 left-2">
            <CountdownTimer auctionEnd={auction.auctionEnd} />
          </div>
          <div className="absolute top-2 left-2">
            <CurrentHighBidBadge
              auctionId={auction.id}
              amount={auction.currentHighBid}
              reservePrice={auction.reservePrice}
            />
          </div>
        </div>
        <CardContent className="flex justify-between items-center">
          <h3 className="text-muted-foreground">
            {auction.make} {auction.model}
          </h3>
          <p className="font-semibold text-sm">{auction.year}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
