"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export async function getAuthTest() {
  const { accessToken } = await auth.api.getAccessToken({
    body: {
      useAccountCookie: true,
    },
    headers: await headers(),
  });

  const res = await fetch(`${process.env.BASE_API_URL}/auctions/test`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({}),
  });

  return {
    status: res.status,
    body: await res.text(),
  };
}

export async function getLogoutUrl(): Promise<string> {
  const idUrl = process.env.NEXT_PUBLIC_ID_URL || "http://localhost:5001";
  const appUrl = process.env.BETTER_AUTH_URL || "http://localhost:3000";

  try {
    const tokenResponse = await auth.api.getAccessToken({
      body: {
        useAccountCookie: true,
      },
      headers: await headers(),
    });

    const idToken = (tokenResponse as { idToken?: string }).idToken;

    const params = new URLSearchParams({
      post_logout_redirect_uri: appUrl,
    });

    if (idToken) {
      params.set("id_token_hint", idToken);
    }

    return `${idUrl}/connect/endsession?${params.toString()}`;
  } catch {
    return `${idUrl}/connect/endsession?post_logout_redirect_uri=${encodeURIComponent(appUrl)}`;
  }
}
