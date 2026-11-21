import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import CarImage from "./CarImage";
import CountdownTimer from "./CountdownTimer";

type Props = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  auction: any;
};

export default function AuctionCard({ auction }: Props) {
  return (
    <Link href={`/listings/${auction.id}`}>
      <Card className="relative mx-auto w-full pt-0">
        <div className="relative">
          <CarImage imageUrl={auction.imageUrl} />
          <div className="absolute bottom-2 left-2">
            <CountdownTimer auctionEnd={auction.auctionEnd} />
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
