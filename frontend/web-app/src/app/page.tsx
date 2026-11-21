import { AppPagination } from "@/components/ui/app-pagination";
import Listings from "@/features/listings/Listings";

export default function Home() {
  return (
    <div>
      <Listings />
      <AppPagination />
    </div>
  );
}
