"use server";

import { auth } from "@/lib/auth";
import { Auction, PagedResult } from "@/lib/types";
import { headers } from "next/headers";
import { FieldValues } from "react-hook-form";

const baseUrl = process.env.BASE_API_URL || "http://localhost:6001";

export type ListingSearchParams = {
  pageNumber?: string | string[];
  pageSize?: string | string[];
  searchTerm?: string | string[];
  orderBy?: string | string[];
  filterBy?: string | string[];
  seller?: string;
  winner?: string;
};

export async function getListings(
  params: ListingSearchParams = {}
): Promise<PagedResult<Auction>> {
  const { pageNumber, pageSize, searchTerm, orderBy, filterBy, seller, winner } =
    params;

  const query = new URLSearchParams({
    pageNumber: pageNumber?.toString() || "1",
    pageSize: pageSize?.toString() || "8",
  });

  if (searchTerm) {
    query.set("searchTerm", searchTerm.toString());
  }

  if (winner) {
    query.set("winner", winner);
  }

  if (seller) {
    query.set("seller", seller);
  }

  query.set("orderBy", orderBy?.toString() || "endingSoon");
  query.set("filterBy", filterBy?.toString() || "live");

  const res = await fetch(`${baseUrl}/search?${query}`);

  if (!res.ok) throw new Error("Failed to fetch data");

  return res.json();
}

export async function getListingDetails(id: string): Promise<Auction> {
  const res = await fetch(`${baseUrl}/auctions/${id}`);

  if (!res.ok) throw new Error("Failed to fetch data");

  return res.json();
}

export async function createListing(values: FieldValues) {
  const { accessToken } = await auth.api.getAccessToken({
    body: {
      useAccountCookie: true,
    },
    headers: await headers(),
  });

  if (!accessToken) throw new Error("Unauthorized");

  const res = await fetch(`${baseUrl}/auctions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify(values),
  });

  if (!res.ok) {
    const errorText = await res.text();
    console.error("createListing error:", res.status, errorText);
    throw new Error(errorText || "Failed to create auction");
  }

  return res.json();
}
