import { getListingDetails } from "@/features/listings/actions";
import { notFound } from "next/navigation";

export default async function ListingDetailedPage(
  props: PageProps<"/listings/[id]">
) {
  const { id } = await props.params;
  const auction = await getListingDetails(id);

  if (!auction) return notFound();

  return (
    <div>
      {auction.make} {auction.model}
    </div>
  );
}
