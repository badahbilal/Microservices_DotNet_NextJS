"use client";

import { Button } from "@/components/ui/button";
import { useState, useTransition } from "react";
import { getAuthTest } from "./actions";

export default function AuthTestButton() {
  const [result, setResult] = useState<{ status: number; body: string } | null>(
    null
  );
  const [isPending, startTransition] = useTransition();

  const handleClick = () => {
    setResult(null);
    startTransition(async () => {
      const res = await getAuthTest();
      setResult(res);
    });
  };

  return (
    <div className="flex flex-col gap-3">
      <Button disabled={isPending} onClick={handleClick}>
        {isPending ? "Testing endpoint..." : "Test auth"}
      </Button>

      {result && (
        <div className="rounded border border-foreground p-3 flex flex-col gap-3">
          <div>HTTP {result.status}</div>
          <pre>{result.body || "Unauthorized"}</pre>
        </div>
      )}
    </div>
  );
}
