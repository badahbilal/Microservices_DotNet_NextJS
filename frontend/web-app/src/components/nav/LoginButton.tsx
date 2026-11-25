"use client";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";

export default function LoginButton() {
  return (
    <Button
      variant="outline"
      size="lg"
      onClick={() =>
        authClient.signIn.social({
          provider: "duende",
          callbackURL: "/session",
        })
      }
    >
      Login
    </Button>
  );
}
