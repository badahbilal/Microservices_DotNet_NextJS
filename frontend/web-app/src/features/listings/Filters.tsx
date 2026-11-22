"use client";

import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  ArrowDownAZ,
  ClockArrowDown,
  ClockPlus,
  Flame,
  OctagonPause,
  Timer,
} from "lucide-react";

const orderButtons = [
  { label: "Alphabetical", icon: ArrowDownAZ, value: "make" },
  { label: "End date", icon: ClockArrowDown, value: "endingSoon" },
  { label: "Recently added", icon: ClockPlus, value: "new" },
];

const filterButtons = [
  { label: "Live auctions", icon: Flame, value: "live" },
  { label: "Ending < 10 hours", icon: OctagonPause, value: "endingSoon" },
  { label: "Completed", icon: Timer, value: "finished" },
];

export default function Filters() {
  return (
    <div className="flex justify-between items-center p-4 border-b border-muted-foreground mb-4 -mt-4">
      <div className="text-2xl font-semibold">All listings</div>

      <div className="flex items-center gap-3">
        <span className="uppercase text-sm text-muted-foreground">
          Filter by
        </span>
        <ButtonGroup>
          {filterButtons.map(({ label, icon: Icon, value }) => (
            <Button key={value} variant="outline">
              <Icon />
              {label}
            </Button>
          ))}
        </ButtonGroup>
      </div>

      <div className="flex items-center gap-3">
        <span className="uppercase text-sm text-muted-foreground">
          Order by
        </span>
        <ButtonGroup>
          {orderButtons.map(({ label, icon: Icon, value }) => (
            <Button key={value} variant="outline">
              <Icon />
              {label}
            </Button>
          ))}
        </ButtonGroup>
      </div>
    </div>
  );
}
