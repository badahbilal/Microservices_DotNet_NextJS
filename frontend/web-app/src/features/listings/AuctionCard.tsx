import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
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
          <Image
            src={auction.imageUrl}
            alt="Image of car"
            width={400}
            height={400}
            className="object-cover aspect-16/10 border-b border-muted-foreground/20"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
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
