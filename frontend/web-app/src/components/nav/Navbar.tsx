import { buttonVariants } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/auth";
import { CarFront } from "lucide-react";
import Link from "next/link";
import LoginButton from "./LoginButton";
import SearchInput from "./SearchInput";
import UserMenu from "./UserMenu";

export default async function Navbar() {
  const user = await getCurrentUser();

  return (
    <header className="sticky top-0 z-50 flex justify-between bg-background p-3 items-center shadow-lg">
      <Link className="flex items-center gap-2 text-3xl font-semibold text-red-500" href="/">
        <CarFront size={50} />
        <div>Carsties Auctions</div>
      </Link>
      <SearchInput />
      {user ? (
        <UserMenu user={user} />
      ) : (
        <div className="flex items-center gap-2">
          <LoginButton />
          <Link
            className={buttonVariants({ variant: "default", size: "lg" })}
            href={`${process.env.NEXT_PUBLIC_ID_URL}/Account/Register`}
          >
            Register
          </Link>
        </div>
      )}
    </header>
  );
}
