import { buttonVariants } from "@/components/ui/button";
import { AuctionStatusProvider } from "@/context/AuctionStatusContext";
import {
  getBidsForListing,
  getListingDetails,
} from "@/features/listings/actions";
import CarImage from "@/features/listings/CarImage";
import CountdownTimer from "@/features/listings/CountdownTimer";
import BidPanel from "@/features/listings/details/BidPanel";
import DeleteButton from "@/features/listings/details/DeleteButton";
import MetaCard from "@/features/listings/details/MetaCard";
import { getCurrentUser } from "@/lib/auth";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function ListingDetailedPage(
  props: PageProps<"/listings/[id]">
) {
  const { id } = await props.params;
  const result = await getListingDetails(id);
  const bidResult = await getBidsForListing(id);
  const user = await getCurrentUser();

  if (!result.ok && result.status === 404) return notFound();
  if (!result.ok) throw new Error(result.error);
  if (!bidResult.ok) throw new Error(bidResult.error);

  const { data: auction } = result;
  const { data: bids } = bidResult;
  const isFinished =
    auction.status !== "Live" || new Date(auction.auctionEnd) <= new Date();

  return (
    <AuctionStatusProvider initialFinished={isFinished}>
      <div className="flex flex-col">
        <div className="flex justify-between">
          <div className="flex items-center gap-3">
            <h3 className="text-2xl font-semibold">
              {auction.make} {auction.model}
            </h3>
            {user?.username === auction.seller && (
              <>
                <Link
                  className={buttonVariants({ variant: "outline" })}
                  href={`/listings/${auction.id}/edit`}
                >
                  Edit listing
                </Link>
                <DeleteButton auction={auction} />
              </>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-muted-foreground uppercase">
              Time remaining
            </span>
            <CountdownTimer auctionEnd={auction.auctionEnd} />
          </div>
        </div>

        <div className="flex gap-6 mt-3">
          <div className="flex w-1/2 flex-col">
            <CarImage imageUrl={auction.imageUrl} thumbnail={false} />
            <div className="flex flex-col gap-3 mt-3">
              <div className="flex gap-3">
                <MetaCard label="Mileage" value={auction.mileage} />
                <MetaCard label="Color" value={auction.color} />
                <MetaCard label="Year" value={auction.year} />
                <MetaCard label="Seller" value={auction.seller} />
              </div>
              <MetaCard label="Description" value={auction.description} />
            </div>
          </div>

          <div className="flex flex-col w-1/2">
            <BidPanel auction={auction} bids={bids} />
          </div>
        </div>
      </div>
    </AuctionStatusProvider>
  );
}
