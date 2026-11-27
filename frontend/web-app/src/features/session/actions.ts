"use server";

import { auth } from "@/lib/auth";
import { fetchWrapper } from "@/lib/fetch-wrapper";
import { headers } from "next/headers";

export async function getAuthTest() {
  return await fetchWrapper<string>("/auctions/test", {
    method: "POST",
    body: JSON.stringify({}),
  });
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
