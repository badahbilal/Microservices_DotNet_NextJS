"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CarFront } from "lucide-react";
import { useRouter } from "next/navigation";

type Props = {
  title?: string;
  subtitle?: string;
  showReset?: boolean;
};

export default function EmptyState({
  title = "No matches for this search",
  subtitle = "Try changing the filters or resetting them",
  showReset = true,
}: Props) {
  const router = useRouter();

  return (
    <Card className="h-[50vh] w-1/2 flex flex-col gap-3 justify-center items-center text-center">
      <CarFront className="h-28 w-28" />
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="text-muted-foreground">{subtitle}</p>
      {showReset && (
        <Button className="mt-2" onClick={() => router.push("/")}>
          Reset filters
        </Button>
      )}
    </Card>
  );
}
