"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { User } from "better-auth";
import { CarFront, LogOut, Settings, Trophy, User as UserIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Props = {
  user: User;
};

export default function UserMenu({ user }: Props) {
  const router = useRouter();

  const signOut = () => {
    void authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/");
          router.refresh();
        },
      },
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">{user.name}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>
          <UserIcon />
          My auctions
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Trophy />
          Auctions won
        </DropdownMenuItem>
        <DropdownMenuItem>
          <CarFront />
          Sell my car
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
