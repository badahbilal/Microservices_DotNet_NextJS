import { AppPagination } from "@/components/ui/app-pagination";
import { getListings } from "@/features/listings/actions";
import Listings from "@/features/listings/Listings";

export default async function Home(props: PageProps<"/">) {
  const searchParams = await props.searchParams;
  const page = Number(searchParams["pageNumber"] || 1);
  const data = await getListings(page);

  return (
    <div>
      <Listings auctions={data.results} />
      <AppPagination page={page} pageSize={4} totalCount={data.totalCount} />
    </div>
  );
}
