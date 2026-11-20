async function getListings() {
  const res = await fetch("http://localhost:6001/search");

  if (!res.ok) throw new Error("Failed to fetch data");

  return res.json();
}

export default async function Listings() {
  const data = await getListings();

  return (
    <div>
      <pre>{JSON.stringify(data.results, null, 2)}</pre>
    </div>
  );
}
