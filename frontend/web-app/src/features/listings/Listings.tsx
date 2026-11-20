import AuctionCard from "./AuctionCard";

async function getListings() {
  const res = await fetch("http://localhost:6001/search");

  if (!res.ok) throw new Error("Failed to fetch data");

  return res.json();
}

export default async function Listings() {
  const data = await getListings();

  return (
    <div className="grid grid-cols-4 gap-6">
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      {data.results.map((auction: any) => (
        <AuctionCard auction={auction} key={auction.id} />
      ))}
    </div>
  );
}
