import { CarFront } from "lucide-react";
import Link from "next/link";
import LoginButton from "./LoginButton";
import SearchInput from "./SearchInput";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 flex justify-between bg-background p-3 items-center shadow-lg">
      <Link className="flex items-center gap-2 text-3xl font-semibold text-red-500" href="/">
        <CarFront size={50} />
        <div>Carsties Auctions</div>
      </Link>
      <SearchInput />
      <LoginButton />
    </header>
  );
}
