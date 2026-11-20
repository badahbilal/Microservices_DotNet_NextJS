import { Card } from "@/components/ui/card";

type Props = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  auction: any;
};

export default function AuctionCard({ auction }: Props) {
  return (
    <Card className="p-4">
      {auction.make} {auction.model}
    </Card>
  );
}
