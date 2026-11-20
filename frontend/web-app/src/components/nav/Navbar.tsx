import { CarFront } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 flex justify-between bg-background p-3 items-center shadow-lg">
      <div className="flex items-center gap-2 text-3xl font-semibold text-red-500">
        <CarFront size={50} />
        <div>Carsties Auctions</div>
      </div>
      <div>Search</div>
      <div>Login</div>
    </header>
  );
}
