"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SessionUser } from "@/lib/auth";
import { authClient } from "@/lib/auth-client";
import { getLogoutUrl } from "@/features/session/actions";
import {
  CarFront,
  ChevronDown,
  LogOut,
  Settings,
  Trophy,
  User as UserIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

type Props = {
  user: SessionUser;
};

export default function UserMenu({ user }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setParams = (key: "seller" | "winner", value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (key === "seller" && params.has("winner")) {
      params.delete("winner");
    }

    if (key === "winner" && params.has("seller")) {
      params.delete("seller");
    }

    params.set(key, value);
    params.set("pageNumber", "1");

    const dest = pathname === "/" ? pathname : "/";
    router.push(`${dest}?${params.toString()}`);
  };

  const signOut = async () => {
    const logoutUrl = await getLogoutUrl();

    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          window.location.href = logoutUrl;
        },
      },
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">
          {user.name}
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem onClick={() => setParams("seller", user.username)}>
          <UserIcon />
          My auctions
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setParams("winner", user.username)}>
          <Trophy />
          Auctions won
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link className="flex gap-2 items-center" href="/listings/create">
            <CarFront />
            Sell my car
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link className="flex gap-2 items-center" href="/session">
            <Settings />
            Session
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={signOut}>
          <LogOut />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
